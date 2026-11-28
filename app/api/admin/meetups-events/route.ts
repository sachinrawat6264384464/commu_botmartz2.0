import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";
import {
  getCollectionsForType,
  INITIAL_EXPERT_EVENTS,
  INITIAL_SUNDAY_MEETUPS,
  ManagedSession,
  RsvpStatus,
  SessionMode,
  SessionProgramType,
  SessionRegistration,
} from "@/lib/meetups-events";

async function loadBucket(programType: SessionProgramType) {
  if (!adminDb) {
    return { sessions: [], registrations: [], yesCount: 0, noCount: 0, totalRevenue: 0 };
  }
  const { sessionsCol, registrationsCol } = getCollectionsForType(programType);

  let sSnap = await adminDb.collection(sessionsCol).get();
  if (sSnap.empty) {
    const seeds = programType === "expert_event" ? INITIAL_EXPERT_EVENTS : INITIAL_SUNDAY_MEETUPS;
    const batch = adminDb.batch();
    for (const s of seeds) batch.set(adminDb.collection(sessionsCol).doc(s.id), s);
    await batch.commit();
    sSnap = await adminDb.collection(sessionsCol).get();
  }

  const rSnap = await adminDb.collection(registrationsCol).get();
  const registrations: SessionRegistration[] = rSnap.docs
    .map((d) => {
      const data = d.data() as SessionRegistration;
      return {
        ...data,
        registrationId: data.registrationId || d.id,
        rsvpStatus: (data.rsvpStatus === "NO" ? "NO" : "YES") as RsvpStatus,
      };
    })
    .sort((a, b) => (b.registeredAt || 0) - (a.registeredAt || 0));

  const yesMap: Record<string, number> = {};
  const noMap: Record<string, number> = {};
  const revMap: Record<string, number> = {};
  let totalYes = 0;
  let totalNo = 0;
  let totalRevenue = 0;

  for (const r of registrations) {
    if (r.rsvpStatus === "NO") {
      noMap[r.sessionId] = (noMap[r.sessionId] || 0) + 1;
      totalNo++;
    } else {
      yesMap[r.sessionId] = (yesMap[r.sessionId] || 0) + 1;
      totalYes++;
    }
    const amt = Number(r.amountPaid || 0);
    revMap[r.sessionId] = (revMap[r.sessionId] || 0) + amt;
    totalRevenue += amt;
  }

  const sessions = sSnap.docs
    .map((d) => {
      const s = d.data() as ManagedSession;
      const id = s.id || d.id;
      const yesCount = yesMap[id] || 0;
      const noCount = noMap[id] || 0;
      return {
        ...s,
        id,
        yesCount,
        noCount,
        registeredCount: yesCount,
        seatsLeft: Math.max(0, Number(s.seatLimit || 0) - yesCount),
        revenueCollected: revMap[id] || 0,
      };
    })
    .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

  return { sessions, registrations, yesCount: totalYes, noCount: totalNo, totalRevenue };
}

export async function GET() {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const [meetups, expertEvents, cfgSnap] = await Promise.all([
      loadBucket("meetup"),
      loadBucket("expert_event"),
      adminDb.collection("site_settings").doc("meetups_events_config").get(),
    ]);
    const paymentEnabled = cfgSnap.exists ? Boolean(cfgSnap.data()?.paymentEnabled) : false;

    return NextResponse.json({
      success: true,
      paymentEnabled,
      meetups,
      expertEvents,
    });
  } catch (err: any) {
    console.error("[AdminMeetupsEvents GET] Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to load meetups & events." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const body = await req.json().catch(() => ({}));

    // Toggle global payment mode (OFF = Yes/No RSVP, ON = Razorpay Paid)
    if (body?.action === "toggle_payment_mode") {
      const paymentEnabled = Boolean(body?.paymentEnabled);
      await adminDb
        .collection("site_settings")
        .doc("meetups_events_config")
        .set({ paymentEnabled, updatedAt: Date.now() }, { merge: true });
      return NextResponse.json({
        success: true,
        paymentEnabled,
        message: paymentEnabled
          ? "Payment Mode ON — Public pages switched to Razorpay Checkout."
          : "Payment Mode OFF — Public pages switched to Yes / No RSVP.",
      });
    }

    const programType: SessionProgramType = body?.programType === "expert_event" ? "expert_event" : "meetup";
    const mode: SessionMode = body?.mode === "OFFLINE" ? "OFFLINE" : "ONLINE";
    const title = String(body?.title || "").trim();
    const topic = String(body?.topic || "").trim();
    if (!title || !topic) {
      return NextResponse.json({ success: false, error: "Title and topic are required." }, { status: 400 });
    }

    const now = Date.now();
    const id = `${programType === "expert_event" ? "ee" : "sm"}-${mode.toLowerCase()}-${now.toString().slice(-5)}`;
    const { sessionsCol } = getCollectionsForType(programType);

    const session: ManagedSession = {
      id,
      programType,
      mode,
      title,
      topic,
      description: String(body?.description || "").trim(),
      speakerName: String(body?.speakerName || "Soham Sharma").trim(),
      speakerRole: String(body?.speakerRole || "Industry Expert & AI Architect").trim(),
      scheduleTiming: String(body?.scheduleTiming || "Sunday • 11:00 AM IST").trim(),
      duration: String(body?.duration || "90 Mins").trim(),
      venueOrPlatform: String(
        body?.venueOrPlatform || (mode === "ONLINE" ? "Live Online (Link sent via email)" : "Botmartz Hub, Indore")
      ).trim(),
      joinLink: String(body?.joinLink || "").trim(),
      seatLimit: Math.max(1, Number(body?.seatLimit || (programType === "expert_event" ? 20 : 15))),
      price: Math.max(0, Number(body?.price || 0)),
      status: "OPEN",
      createdAt: now,
      updatedAt: now,
    };

    await adminDb.collection(sessionsCol).doc(id).set(session);
    return NextResponse.json({ success: true, session });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Create failed." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const body = await req.json().catch(() => ({}));

    // Toggle global payment mode (OFF = Yes/No RSVP, ON = Razorpay Paid)
    if (body?.action === "toggle_payment_mode") {
      const paymentEnabled = Boolean(body?.paymentEnabled);
      await adminDb
        .collection("site_settings")
        .doc("meetups_events_config")
        .set({ paymentEnabled, updatedAt: Date.now() }, { merge: true });
      return NextResponse.json({
        success: true,
        paymentEnabled,
        message: paymentEnabled
          ? "Payment Mode ON — Public pages switched to Razorpay Checkout."
          : "Payment Mode OFF — Public pages switched to Yes / No RSVP.",
      });
    }

    const programType: SessionProgramType = body?.programType === "expert_event" ? "expert_event" : "meetup";
    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);

    // Update RSVP status (YES <-> NO) for a registration
    if (body?.action === "update_rsvp") {
      const registrationId = String(body?.registrationId || "").trim();
      const rsvpStatus: RsvpStatus = String(body?.rsvpStatus || "YES").toUpperCase() === "NO" ? "NO" : "YES";
      if (!registrationId) {
        return NextResponse.json({ success: false, error: "Registration ID required." }, { status: 400 });
      }
      await adminDb.collection(registrationsCol).doc(registrationId).set({ rsvpStatus }, { merge: true });
      return NextResponse.json({ success: true, message: `RSVP updated to ${rsvpStatus}.` });
    }

    const id = String(body?.id || "").trim();
    if (!id) {
      return NextResponse.json({ success: false, error: "Session ID is required." }, { status: 400 });
    }

    const ref = adminDb.collection(sessionsCol).doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return NextResponse.json({ success: false, error: "Session not found." }, { status: 404 });
    }

    if (body?.action === "send_join_link") {
      const joinLink = String(body?.joinLink || "").trim();
      if (!joinLink) {
        return NextResponse.json({ success: false, error: "Joining link is required." }, { status: 400 });
      }
      const ws = snap.data() as ManagedSession;
      await ref.set({ joinLink, updatedAt: Date.now() }, { merge: true });

      const regsSnap = await adminDb
        .collection(registrationsCol)
        .where("sessionId", "==", id)
        .get();

      let sentCount = 0;
      for (const rDoc of regsSnap.docs) {
        const reg = rDoc.data() as SessionRegistration;
        if (!reg.email || reg.rsvpStatus === "NO") continue;
        const html = wrapInBaseLayout({
          title: `Joining Link: ${ws.title}`,
          badge: "LIVE SESSION LINK",
          contentHtml: `
            <h1 style="margin:0 0 10px 0;font-size:20px;font-weight:800;color:#FFFFFF;">Your Session Link Is Ready</h1>
            <p style="margin:0 0 14px 0;font-size:13px;color:#CBD5E1;">
              Hi <strong style="color:#FFFFFF;">${sanitizeInput(reg.name)}</strong>, use the link below to join <strong style="color:#FFFFFF;">${sanitizeInput(ws.title)}</strong> (${sanitizeInput(ws.scheduleTiming)}):
            </p>
            <div style="text-align:center;margin:18px 0;">
              <a href="${joinLink}" style="display:inline-block;background:#D9F83B;color:#020617;font-weight:800;padding:12px 24px;border-radius:10px;text-decoration:none;">
                Join Live Session &rarr;
              </a>
            </div>
            <p style="font-size:12px;color:#93C5FD;">Pass Code: <strong>${sanitizeInput(reg.ticketCode)}</strong></p>
          `,
        });
        const r = await emailProvider.sendEmail({
          to: reg.email,
          subject: `Joining Link: ${ws.title} (${reg.ticketCode})`,
          html,
          text: `Hi ${reg.name}, join ${ws.title} (${ws.scheduleTiming}) at: ${joinLink}. Pass: ${reg.ticketCode}`,
        });
        if (r.success) sentCount++;
      }

      return NextResponse.json({
        success: true,
        sentCount,
        message: `Joining link saved and sent to ${sentCount} "YES" attendee(s).`,
      });
    }

    const allowedFields = [
      "title",
      "topic",
      "description",
      "speakerName",
      "speakerRole",
      "scheduleTiming",
      "duration",
      "venueOrPlatform",
      "joinLink",
      "seatLimit",
      "price",
      "status",
      "mode",
    ];
    const updates: Record<string, any> = { updatedAt: Date.now() };
    for (const k of allowedFields) {
      if (body[k] !== undefined) updates[k] = body[k];
    }
    await ref.set(updates, { merge: true });
    return NextResponse.json({ success: true, message: "Session updated." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Update failed." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const target = req.nextUrl.searchParams.get("target") || "session";
    const programType: SessionProgramType =
      req.nextUrl.searchParams.get("programType") === "expert_event" ? "expert_event" : "meetup";
    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);

    if (target === "registration") {
      const registrationId = req.nextUrl.searchParams.get("registrationId") || "";
      if (!registrationId) {
        return NextResponse.json({ success: false, error: "Registration ID required." }, { status: 400 });
      }
      await adminDb.collection(registrationsCol).doc(registrationId).delete();
      return NextResponse.json({ success: true, message: "Registration deleted." });
    }

    const id = req.nextUrl.searchParams.get("id") || "";
    if (!id) {
      return NextResponse.json({ success: false, error: "Session ID required." }, { status: 400 });
    }
    await adminDb.collection(sessionsCol).doc(id).delete();
    return NextResponse.json({ success: true, message: "Session deleted." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Delete failed." }, { status: 500 });
  }
}
