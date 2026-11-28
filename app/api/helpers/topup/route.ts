import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { adminDb } from "@/lib/firebase-admin";
import { adjustStudentWallet } from "@/lib/wallet";
import { getCoinPack } from "@/lib/helpers";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";

export async function POST(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || "create-order");
    const email = String(body?.email || "").trim().toLowerCase();
    const name = String(body?.name || "").trim() || "Builder";
    const packId = String(body?.packId || "").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ success: false, error: "Please login first to top-up Karma Coins." }, { status: 401 });
    }

    const pack = getCoinPack(packId);
    if (!pack) {
      return NextResponse.json({ success: false, error: "Invalid Karma Coin pack." }, { status: 400 });
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (action === "create-order") {
      if (!keyId || !keySecret) {
        return NextResponse.json({ success: false, error: "Razorpay keys are not configured." }, { status: 500 });
      }

      const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const orderRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${authHeader}`,
        },
        body: JSON.stringify({
          amount: pack.priceInr * 100,
          currency: "INR",
          receipt: `kc_${Date.now()}`,
          notes: {
            email,
            packId: pack.id,
            coins: String(pack.coins),
          },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        return NextResponse.json(
          { success: false, error: orderData?.error?.description || "Failed to create Razorpay order." },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        orderId: orderData.id,
        amount: orderData.amount,
        currency: orderData.currency,
        keyId,
        pack,
      });
    }

    if (action === "verify-payment") {
      if (!keySecret) {
        return NextResponse.json({ success: false, error: "Razorpay secret missing." }, { status: 500 });
      }
      const razorpayOrderId = String(body?.razorpayOrderId || "");
      const razorpayPaymentId = String(body?.razorpayPaymentId || "");
      const razorpaySignature = String(body?.razorpaySignature || "");

      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
        return NextResponse.json({ success: false, error: "Payment verification fields missing." }, { status: 400 });
      }

      const expectedSig = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest("hex");

      if (expectedSig !== razorpaySignature) {
        return NextResponse.json({ success: false, error: "Invalid payment signature." }, { status: 400 });
      }

      // Prevent duplicate credit for the same paymentId
      const existingPay = await adminDb
        .collection("payments")
        .where("razorpayPaymentId", "==", razorpayPaymentId)
        .limit(1)
        .get();

      if (!existingPay.empty) {
        return NextResponse.json({ success: false, error: "Payment already credited." }, { status: 409 });
      }

      const walletRes = await adjustStudentWallet(
        email,
        pack.coins,
        "EARN",
        `Karma Coins Top-Up: ${pack.name} (+${pack.coins} Coins | ₹${pack.priceInr})`,
        razorpayPaymentId
      );

      if (!walletRes.success) {
        return NextResponse.json({ success: false, error: walletRes.error || "Failed to credit coins." }, { status: 500 });
      }

      const now = new Date().toISOString();
      await adminDb.collection("payments").add({
        studentEmail: email,
        studentName: name,
        amount: pack.priceInr,
        currency: "INR",
        category: "KARMA_COINS_TOPUP",
        itemName: `${pack.name} (${pack.coins} Karma Coins)`,
        coinsCredited: pack.coins,
        razorpayOrderId,
        razorpayPaymentId,
        status: "SUCCESS",
        createdAt: now,
      });

      const html = wrapInBaseLayout({
        title: "Karma Coins Wallet Credited | Botmartz",
        badge: "Karma Wallet",
        recipientEmail: email,
        contentHtml: `
          <p style="margin:0 0 12px;color:#0f172a;font-size:15px;">Hi <strong>${sanitizeInput(name)}</strong>,</p>
          <p style="margin:0 0 16px;color:#334155;font-size:14px;line-height:1.6;">
            Your Karma Wallet top-up was successful! <strong>+${pack.coins} Karma Coins</strong> have been credited to your account.
          </p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;font-size:13px;color:#334155;line-height:1.7;">
            <strong>Pack:</strong> ${sanitizeInput(pack.name)}<br/>
            <strong>Amount Paid:</strong> ₹${pack.priceInr}<br/>
            <strong>Payment ID:</strong> ${sanitizeInput(razorpayPaymentId)}<br/>
            <strong>New Wallet Balance:</strong> ${walletRes.newBalance} Karma Coins
          </div>
        `,
      });

      emailProvider
        .sendEmail({
          to: email,
          subject: `+${pack.coins} Karma Coins Added | Botmartz Receipt`,
          html,
        })
        .catch(() => {});

      return NextResponse.json({
        success: true,
        coinsCredited: pack.coins,
        newBalance: walletRes.newBalance,
      });
    }

    return NextResponse.json({ success: false, error: "Unsupported action." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Top-up failed." }, { status: 500 });
  }
}
