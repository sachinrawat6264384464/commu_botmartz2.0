import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import {
  getCollectionsForType,
  INITIAL_EXPERT_EVENTS,
  INITIAL_SUNDAY_MEETUPS,
  ManagedSession,
  SessionProgramType,
} from "@/lib/meetups-events";

export async function GET(req: NextRequest) {
  try {
    const typeParam = req.nextUrl.searchParams.get("type");
    const programType: SessionProgramType = typeParam === "expert_event" ? "expert_event" : "meetup";

    if (!adminDb) {
      return NextResponse.json(
        { success: false, error: "Firestore database is not connected." },
        { status: 500 }
      );
    }

    const { sessionsCol, registrationsCol } = getCollectionsForType(programType);
    const colRef = adminDb.collection(sessionsCol);
    let snap = await colRef.get();

    // Seed initial sessions into dedicated Firestore collection if empty
    if (snap.empty) {
      const seeds = programType === "expert_event" ? INITIAL_EXPERT_EVENTS : INITIAL_SUNDAY_MEETUPS;
      const batch = adminDb.batch();
      for (const s of seeds) {
        batch.set(colRef.doc(s.id), s);
      }
      await batch.commit();
      snap = await colRef.get();
    }

    // Read global payment mode toggle from Firestore (default false = Yes/No RSVP)
    const cfgSnap = await adminDb.collection("site_settings").doc("meetups_events_config").get();
    const paymentEnabled = cfgSnap.exists ? Boolean(cfgSnap.data()?.paymentEnabled) : false;

    // Count live YES & NO RSVPs per session from dedicated registrations collection
    const regSnap = await adminDb.collection(registrationsCol).get();
    const yesMap: Record<string, number> = {};
    const noMap: Record<string, number> = {};
    regSnap.forEach((doc) => {
      const d = doc.data();
      const sid = String(d?.sessionId || "");
      if (!sid) return;
      const status = String(d?.rsvpStatus || "YES").toUpperCase();
      if (status === "NO") noMap[sid] = (noMap[sid] || 0) + 1;
      else yesMap[sid] = (yesMap[sid] || 0) + 1;
    });

    const sessions = snap.docs.map((doc) => {
      const s = doc.data() as ManagedSession;
      const id = s.id || doc.id;
      const yesCount = yesMap[id] || 0;
      const noCount = noMap[id] || 0;
      const seatsLeft = Math.max(0, Number(s.seatLimit || 0) - yesCount);
      return {
        ...s,
        id,
        yesCount,
        noCount,
        registeredCount: yesCount,
        seatsLeft,
      };
    });

    sessions.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    return NextResponse.json({
      success: true,
      programType,
      paymentEnabled,
      sessions,
    });
  } catch (err: any) {
    console.error("[MeetupsEvents GET] Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to load sessions." },
      { status: 500 }
    );
  }
}
