import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { adminDb } from "@/lib/firebase-admin";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";
import {
  getCollectionsForType,
  ManagedSession,
  SessionProgramType,
  SessionRegistration,
} from "@/lib/meetups-events";

export async function POST(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const sessionId = String(body?.sessionId || "").trim();
    const programType: SessionProgramType = body?.programType === "expert_event" ? "expert_event" : "meetup";
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const phone = String(body?.phone || "").trim();
    const organization = String(body?.organization || "").trim() || "Independent Builder";
    const razorpayOrderId = String(body?.razorpayOrderId || "");
    const razorpayPaymentId = String(body?.razorpayPaymentId || "");
    const razorpaySignature = String(body?.razorpaySignature || "");

    if (!sessionId || !name || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Name, valid email, and session are required." },
        { status: 400 }
      );
    }

    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);
    const sessionSnap = await adminDb.collection(sessionsCol).doc(sessionId).get();
    if (!sessionSnap.exists) {
      return NextResponse.json({ success: false, error: "Session not found." }, { status: 404 });
    }

    const session = sessionSnap.data() as ManagedSession;
    const amountPaid = Number(session.price || 0);

    if (amountPaid > 0) {
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return NextResponse.json({ success: false, error: "Razorpay secret missing." }, { status: 500 });
      }
      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
        return NextResponse.json({ success: false, error: "Payment details missing." }, { status: 400 });
      }
      const expectedSig = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest("hex");

      if (expectedSig !== razorpaySignature) {
        return NextResponse.json({ success: false, error: "Invalid payment signature." }, { status: 400 });
      }
    }

    // Re-verify seat capacity before saving
    const regsSnap = await adminDb
      .collection(registrationsCol)
      .where("sessionId", "==", sessionId)
      .get();

    if (regsSnap.size >= Number(session.seatLimit || 0)) {
      return NextResponse.json({ success: false, error: "Session seats are full." }, { status: 409 });
    }

    const now = Date.now();
    const prefix = programType === "expert_event" ? "BM-EE" : "BM-SM";
    const registrationId = `${prefix}_${now}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const ticketCode = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    const receiptNumber = `RCPT-${now.toString().slice(-8)}`;

    const record: SessionRegistration = {
      registrationId,
      sessionId,
      programType,
      mode: session.mode,
      sessionTitle: session.title,
      topic: session.topic,
      scheduleTiming: session.scheduleTiming,
      rsvpStatus: "YES",
      name,
      email,
      phone,
      organization,
      amountPaid,
      currency: "INR",
      razorpayOrderId: razorpayOrderId || "FREE",
      razorpayPaymentId: razorpayPaymentId || "FREE",
      ticketCode,
      receiptNumber,
      registeredAt: now,
    };

    await adminDb.collection(registrationsCol).doc(registrationId).set(record);

    if (amountPaid > 0) {
      await adminDb.collection("payments").doc(registrationId).set({
        email,
        name,
        amount: amountPaid,
        currency: "INR",
        purpose: `${programType === "expert_event" ? "Expert Event" : "Sunday Meetup"}: ${session.title}`,
        razorpayOrderId,
        razorpayPaymentId,
        status: "CAPTURED",
        createdAt: new Date(now).toISOString(),
      });
    }

    const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com").replace(/\/+$/, "");
    const accessNotice =
      session.mode === "ONLINE"
        ? "Your live Online Joining Link will be sent to this registered email before the session starts."
        : `Venue: ${sanitizeInput(session.venueOrPlatform)}`;

    // Email with Platform Advertisement Sections FIRST + Detailed Payment Receipt
    const contentHtml = `
      <div style="background:#0F172A;border:1px solid #1E293B;border-radius:12px;padding:18px;margin-bottom:22px;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;color:#D9F83B;text-transform:uppercase;margin-bottom:8px;">
          EXPLORE BOTMARTZ ENGINEERING PLATFORM
        </div>
        <p style="margin:0 0 14px 0;font-size:13px;color:#CBD5E1;line-height:1.5;">
          Level up with our structured builder ecosystem while you prepare for your session:
        </p>
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;color:#E2E8F0;">
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #1E293B;">
              <strong style="color:#FFFFFF;">1. Live Hands-on Workshops</strong> — Python FastAPI, Hybrid RAG &amp; LangGraph cohorts
              <br/><a href="${baseUrl}/workshops" style="color:#93C5FD;text-decoration:underline;">Browse Workshops &rarr;</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #1E293B;">
              <strong style="color:#FFFFFF;">2. Doubt-Solving &amp; Project Review Sessions</strong> — Live debugging, peer architecture reviews &amp; founder audits
              <br/><a href="${baseUrl}/discussions" style="color:#93C5FD;text-decoration:underline;">Join Tech Discussions &rarr;</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #1E293B;">
              <strong style="color:#FFFFFF;">3. Online AI Hackathons &amp; Challenges</strong> — 48-hour buildathons, prizes &amp; leaderboard ranks
              <br/><a href="${baseUrl}/hackathons" style="color:#93C5FD;text-decoration:underline;">Explore Hackathons &rarr;</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;">
              <strong style="color:#FFFFFF;">4. Engineering Playground (59 Production PRDs)</strong> — Daily GitHub Proof-of-Work &amp; 32 Career Roadmaps
              <br/><a href="${baseUrl}/arena" style="color:#93C5FD;text-decoration:underline;">Open Engineering Arena &rarr;</a>
            </td>
          </tr>
        </table>
      </div>

      <h1 style="margin:0 0 8px 0;font-size:21px;font-weight:800;color:#FFFFFF;">
        Registration &amp; Payment Receipt Confirmed
      </h1>
      <p style="margin:0 0 16px 0;font-size:13px;color:#CBD5E1;line-height:1.6;">
        Hi <strong style="color:#FFFFFF;">${sanitizeInput(name)}</strong>, your seat is confirmed for <strong style="color:#FFFFFF;">${sanitizeInput(session.title)}</strong>.
      </p>

      <div style="background:#162774;border:1px solid #3B5BDB;border-radius:12px;padding:16px;margin-bottom:16px;">
        <table width="100%" cellpadding="4" cellspacing="0" style="font-size:12px;color:#E2E8F0;">
          <tr><td style="color:#93C5FD;font-weight:700;">Receipt Number</td><td align="right" style="font-weight:800;color:#FFFFFF;">${receiptNumber}</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Ticket Code</td><td align="right" style="font-weight:800;color:#D9F83B;">${ticketCode}</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Session Mode</td><td align="right" style="font-weight:700;color:#FFFFFF;">${session.mode}</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Topic</td><td align="right" style="color:#FFFFFF;">${sanitizeInput(session.topic)}</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Timing</td><td align="right" style="color:#FFFFFF;">${sanitizeInput(session.scheduleTiming)}</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Amount Paid</td><td align="right" style="font-weight:800;color:#FFFFFF;">&#8377;${amountPaid} INR</td></tr>
          <tr><td style="color:#93C5FD;font-weight:700;">Payment ID</td><td align="right" style="font-family:monospace;color:#CBD5E1;">${sanitizeInput(record.razorpayPaymentId)}</td></tr>
        </table>
      </div>

      <p style="margin:0;font-size:12px;color:#93C5FD;line-height:1.5;">
        <strong>Access Info:</strong> ${accessNotice}
      </p>
    `;

    const html = wrapInBaseLayout({
      title: `Receipt: ${session.title}`,
      badge: session.mode === "ONLINE" ? "ONLINE SEAT CONFIRMED" : "OFFLINE SEAT CONFIRMED",
      contentHtml,
    });

    await emailProvider
      .sendEmail({
        to: email,
        subject: `Receipt & Seat Confirmed: ${session.title} (${ticketCode})`,
        html,
        text: `Hi ${name}, your seat for ${session.title} (${session.mode}) is confirmed. Timing: ${session.scheduleTiming}. Receipt: ${receiptNumber}, Ticket: ${ticketCode}, Paid: INR ${amountPaid}. ${accessNotice}`,
      })
      .catch((e) => console.warn("[MeetupsEvents Email] Warning:", e));

    return NextResponse.json({
      success: true,
      registration: record,
    });
  } catch (err: any) {
    console.error("[MeetupsEvents VerifyPayment] Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Payment verification failed." },
      { status: 500 }
    );
  }
}
