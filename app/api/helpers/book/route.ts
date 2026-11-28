import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { adjustStudentWallet } from "@/lib/wallet";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";
import {
  getHelpCategory,
  getHelperProfile,
  HelpCategoryId,
  HelperBookingRecord,
} from "@/lib/helpers";

export async function GET(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const email = String(req.nextUrl.searchParams.get("email") || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ success: false, error: "Authenticated email required." }, { status: 400 });
    }

    const snap = await adminDb
      .collection("helper_bookings")
      .where("studentEmail", "==", email)
      .get();

    const bookings = snap.docs
      .map((d) => ({ id: d.id, ...d.data() } as HelperBookingRecord & { id: string }))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ success: true, bookings });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to load bookings." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const studentEmail = String(body?.studentEmail || "").trim().toLowerCase();
    const studentName = String(body?.studentName || "").trim() || "Builder";
    const helperId = String(body?.helperId || "").trim();
    const categoryId = String(body?.categoryId || "").trim() as HelpCategoryId;
    const projectTitle = String(body?.projectTitle || "").trim() || "General / Career Prep";
    const preferredSlot = String(body?.preferredSlot || "").trim() || "Flexible (Any Evening)";
    const notes = String(body?.notes || "").trim();

    if (!studentEmail || !studentEmail.includes("@")) {
      return NextResponse.json({ success: false, error: "Please login first to book a helper." }, { status: 401 });
    }

    const helper = getHelperProfile(helperId);
    const category = getHelpCategory(categoryId);
    if (!helper || !category) {
      return NextResponse.json({ success: false, error: "Invalid helper or help category selected." }, { status: 400 });
    }

    const bookingId = `HB_${Date.now()}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    // Atomically deduct Karma Coins from student_wallets & log in wallet_transactions
    const walletRes = await adjustStudentWallet(
      studentEmail,
      category.coins,
      "SPEND",
      `Helper Booking: ${category.label} with ${helper.name} (${projectTitle})`,
      bookingId
    );

    if (!walletRes.success) {
      return NextResponse.json(
        {
          success: false,
          insufficientCoins: true,
          error: walletRes.error || `Insufficient Karma Coins. Required: ${category.coins} coins.`,
        },
        { status: 402 }
      );
    }

    const now = new Date().toISOString();
    const record: HelperBookingRecord = {
      bookingId,
      studentEmail,
      studentName,
      helperId: helper.id,
      helperName: helper.name,
      helperRole: helper.role,
      categoryId: category.id,
      categoryLabel: category.label,
      projectTitle,
      preferredSlot,
      notes,
      coinsSpent: category.coins,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
    };

    await adminDb.collection("helper_bookings").doc(bookingId).set(record);

    // Send booking confirmation email
    const html = wrapInBaseLayout({
      title: "Helper Session Request Received | Botmartz",
      badge: "Helper Booking",
      recipientEmail: studentEmail,
      contentHtml: `
        <p style="margin:0 0 12px;color:#0f172a;font-size:15px;">Hi <strong>${sanitizeInput(studentName)}</strong>,</p>
        <p style="margin:0 0 16px;color:#334155;font-size:14px;line-height:1.6;">
          Your request for <strong>${sanitizeInput(category.label)}</strong> with <strong>${sanitizeInput(helper.name)}</strong> (${sanitizeInput(helper.role)}) has been received. Our Admin team will review your preferred timing and send you the Google Meet link shortly.
        </p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:16px;">
          <div style="font-size:13px;color:#334155;line-height:1.7;">
            <strong>Booking ID:</strong> ${sanitizeInput(bookingId)}<br/>
            <strong>Helper:</strong> ${sanitizeInput(helper.name)}<br/>
            <strong>Category:</strong> ${sanitizeInput(category.label)} (${sanitizeInput(category.duration)})<br/>
            <strong>Project / Topic:</strong> ${sanitizeInput(projectTitle)}<br/>
            <strong>Preferred Slot:</strong> ${sanitizeInput(preferredSlot)}<br/>
            <strong>Karma Coins Spent:</strong> -${category.coins} Coins (Remaining Balance: ${walletRes.newBalance} Coins)
          </div>
        </div>
      `,
    });

    emailProvider
      .sendEmail({
        to: studentEmail,
        subject: `Helper Booked: ${category.label} with ${helper.name} | Botmartz`,
        html,
      })
      .catch(() => {});

    return NextResponse.json({
      success: true,
      booking: record,
      newBalance: walletRes.newBalance,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to book helper." }, { status: 500 });
  }
}

