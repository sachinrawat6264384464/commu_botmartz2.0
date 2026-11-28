import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { getCollectionsForType, ManagedSession, SessionProgramType } from "@/lib/meetups-events";

export async function POST(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const sessionId = String(body?.sessionId || "").trim();
    const programType: SessionProgramType = body?.programType === "expert_event" ? "expert_event" : "meetup";
    const email = String(body?.email || "").trim().toLowerCase();

    if (!sessionId || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Session ID and valid email are required." },
        { status: 400 }
      );
    }

    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);
    const sessionSnap = await adminDb.collection(sessionsCol).doc(sessionId).get();
    if (!sessionSnap.exists) {
      return NextResponse.json({ success: false, error: "Session not found." }, { status: 404 });
    }

    const session = sessionSnap.data() as ManagedSession;

    // Check duplicate registration
    const dupSnap = await adminDb
      .collection(registrationsCol)
      .where("sessionId", "==", sessionId)
      .where("email", "==", email)
      .limit(1)
      .get();

    if (!dupSnap.empty) {
      const existing = dupSnap.docs[0].data();
      return NextResponse.json(
        {
          success: false,
          alreadyRegistered: true,
          error: `You are already registered for this session (Ticket: ${existing.ticketCode}).`,
        },
        { status: 409 }
      );
    }

    // Check live seat availability
    const regsSnap = await adminDb
      .collection(registrationsCol)
      .where("sessionId", "==", sessionId)
      .get();

    const bookedCount = regsSnap.size;
    if (bookedCount >= Number(session.seatLimit || 0)) {
      return NextResponse.json(
        { success: false, error: "All seats for this session are sold out." },
        { status: 409 }
      );
    }

    const amount = Number(session.price || 0);
    if (amount <= 0) {
      return NextResponse.json({
        success: true,
        isFree: true,
        amount: 0,
        sessionTitle: session.title,
      });
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, error: "Razorpay keys are not configured." },
        { status: 500 }
      );
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100),
        currency: "INR",
        receipt: `${programType === "expert_event" ? "EE" : "SM"}_${Date.now()}`,
        notes: {
          sessionId,
          programType,
          mode: session.mode,
          email,
        },
      }),
    });

    const rzpOrder = await rzpRes.json();
    if (!rzpRes.ok || !rzpOrder?.id) {
      return NextResponse.json(
        { success: false, error: rzpOrder?.error?.description || "Failed to create Razorpay order." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      isFree: false,
      orderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency || "INR",
      keyId,
      sessionTitle: session.title,
    });
  } catch (err: any) {
    console.error("[MeetupsEvents CreateOrder] Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Unable to create order." },
      { status: 500 }
    );
  }
}
