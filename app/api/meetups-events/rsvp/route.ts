import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";
import {
  getCollectionsForType,
  ManagedSession,
  RsvpStatus,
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
    const rsvpStatus: RsvpStatus = String(body?.rsvpStatus || "YES").toUpperCase() === "NO" ? "NO" : "YES";
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();

    if (!sessionId || !name || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please enter your name and a valid email address." },
        { status: 400 }
      );
    }

    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);
    const sessionSnap = await adminDb.collection(sessionsCol).doc(sessionId).get();
    if (!sessionSnap.exists) {
      return NextResponse.json({ success: false, error: "Session not found." }, { status: 404 });
    }

    const session = sessionSnap.data() as ManagedSession;

    // Check if this email already submitted an RSVP for this session -> update it cleanly
    const existingSnap = await adminDb
      .collection(registrationsCol)
      .where("sessionId", "==", sessionId)
      .where("email", "==", email)
      .limit(1)
      .get();

    // Check seat limit only when submitting YES
    if (rsvpStatus === "YES") {
      const yesSnap = await adminDb
        .collection(registrationsCol)
        .where("sessionId", "==", sessionId)
        .where("rsvpStatus", "==", "YES")
        .get();
      const alreadyYes = !existingSnap.empty && existingSnap.docs[0].data()?.rsvpStatus === "YES";
      if (!alreadyYes && yesSnap.size >= Number(session.seatLimit || 0)) {
        return NextResponse.json(
          { success: false, error: "All seats for this session are full." },
          { status: 409 }
        );
      }
    }

    const now = Date.now();
    const prefix = programType === "expert_event" ? "BM-EE" : "BM-SM";
    const existingData = !existingSnap.empty ? (existingSnap.docs[0].data() as SessionRegistration) : null;
    const registrationId =
      existingData?.registrationId || `${prefix}_${now}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const ticketCode =
      existingData?.ticketCode || `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    const receiptNumber = existingData?.receiptNumber || `RSVP-${now.toString().slice(-8)}`;

    const record: SessionRegistration = {
      registrationId,
      sessionId,
      programType,
      mode: session.mode,
      sessionTitle: session.title,
      topic: session.topic,
      scheduleTiming: session.scheduleTiming,
      rsvpStatus,
      name,
      email,
      amountPaid: 0,
      currency: "INR",
      razorpayOrderId: "RSVP_FREE",
      razorpayPaymentId: "RSVP_FREE",
      ticketCode,
      receiptNumber,
      registeredAt: now,
    };

    await adminDb.collection(registrationsCol).doc(registrationId).set(record, { merge: true });

    if (rsvpStatus === "YES") {
      const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com").replace(/\/+$/, "");
      const accessNotice =
        session.mode === "ONLINE"
          ? "Your live Online Joining Link will be sent to this registered email before the session starts."
          : `Venue: ${sanitizeInput(session.venueOrPlatform)}`;

      const contentHtml = `
        <div style="background:#0F172A;border:1px solid #1E293B;border-radius:12px;padding:18px;margin-bottom:22px;">
          <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;color:#D9F83B;text-transform:uppercase;margin-bottom:8px;">
            EXPLORE BOTMARTZ ENGINEERING PLATFORM
          </div>
          <p style="margin:0 0 14px 0;font-size:13px;color:#CBD5E1;line-height:1.5;">
            Explore our platform offerings while you prepare for your session:
          </p>
          <table width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;color:#E2E8F0;">
            <tr><td style="padding:7px 0;border-bottom:1px solid #1E293B;"><strong style="color:#FFFFFF;">1. Live Workshops</strong> — Python, Hybrid RAG &amp; LangGraph cohorts · <a href="${baseUrl}/workshops" style="color:#93C5FD;">Explore &rarr;</a></td></tr>
            <tr><td style="padding:7px 0;border-bottom:1px solid #1E293B;"><strong style="color:#FFFFFF;">2. Doubt &amp; Project Review Sessions</strong> — Live debugging &amp; peer reviews · <a href="${baseUrl}/discussions" style="color:#93C5FD;">Join Forum &rarr;</a></td></tr>
            <tr><td style="padding:7px 0;border-bottom:1px solid #1E293B;"><strong style="color:#FFFFFF;">3. Online AI Hackathons</strong> — 48-hour buildathons &amp; prizes · <a href="${baseUrl}/hackathons" style="color:#93C5FD;">Compete &rarr;</a></td></tr>
            <tr><td style="padding:7px 0;"><strong style="color:#FFFFFF;">4. Engineering Playground (59 PRDs)</strong> — Daily GitHub Proof-of-Work · <a href="${baseUrl}/arena" style="color:#93C5FD;">Open Arena &rarr;</a></td></tr>
          </table>
        </div>

        <h1 style="margin:0 0 8px 0;font-size:20px;font-weight:800;color:#FFFFFF;">Seat Confirmed (RSVP: YES)</h1>
        <p style="margin:0 0 14px 0;font-size:13px;color:#CBD5E1;">
          Hi <strong style="color:#FFFFFF;">${sanitizeInput(name)}</strong>, your seat is reserved for <strong style="color:#FFFFFF;">${sanitizeInput(session.title)}</strong>.
        </p>
        <div style="background:#162774;border:1px solid #3B5BDB;border-radius:12px;padding:14px;margin-bottom:14px;">
          <table width="100%" cellpadding="4" cellspacing="0" style="font-size:12px;color:#E2E8F0;">
            <tr><td style="color:#93C5FD;font-weight:700;">Pass Code</td><td align="right" style="font-weight:800;color:#D9F83B;">${ticketCode}</td></tr>
            <tr><td style="color:#93C5FD;font-weight:700;">Mode</td><td align="right" style="color:#FFFFFF;">${session.mode}</td></tr>
            <tr><td style="color:#93C5FD;font-weight:700;">Topic</td><td align="right" style="color:#FFFFFF;">${sanitizeInput(session.topic)}</td></tr>
            <tr><td style="color:#93C5FD;font-weight:700;">Timing</td><td align="right" style="color:#FFFFFF;">${sanitizeInput(session.scheduleTiming)}</td></tr>
          </table>
        </div>
        <p style="margin:0;font-size:12px;color:#93C5FD;"><strong>Access Info:</strong> ${accessNotice}</p>
      `;

      const html = wrapInBaseLayout({
        title: `Confirmed: ${session.title}`,
        badge: `${session.mode} SEAT CONFIRMED`,
        contentHtml,
      });

      await emailProvider
        .sendEmail({
          to: email,
          subject: `Seat Confirmed: ${session.title} (${ticketCode})`,
          html,
          text: `Hi ${name}, your seat for ${session.title} (${session.mode}) is confirmed. Timing: ${session.scheduleTiming}. Pass: ${ticketCode}. ${accessNotice}`,
        })
        .catch((e) => console.warn("[RSVP Email] Warning:", e));
    }

    return NextResponse.json({
      success: true,
      registration: record,
    });
  } catch (err: any) {
    console.error("[MeetupsEvents RSVP] Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to save response." },
      { status: 500 }
    );
  }
}
