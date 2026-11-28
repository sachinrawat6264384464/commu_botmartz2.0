import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { emailProvider } from "@/lib/email/provider";
import { sanitizeInput, wrapInBaseLayout } from "@/lib/email/template-engine";

export async function GET() {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const [bookingsSnap, txSnap, paymentsSnap] = await Promise.all([
      adminDb.collection("helper_bookings").get(),
      adminDb.collection("wallet_transactions").limit(250).get(),
      adminDb.collection("payments").where("category", "==", "KARMA_COINS_TOPUP").get(),
    ]);

    const bookings = bookingsSnap.docs
      .map((d) => ({ id: d.id, ...d.data() } as any))
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

    const transactions = txSnap.docs
      .map((d) => {
        const data = d.data() as any;
        const ts = data.timestamp?.toDate?.() ? data.timestamp.toDate().toISOString() : data.timestamp || "";
        return { id: d.id, ...data, timestamp: ts };
      })
      .sort((a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime());

    const topups = paymentsSnap.docs
      .map((d) => ({ id: d.id, ...d.data() } as any))
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

    const totalRequests = bookings.length;
    const pendingMeets = bookings.filter((b) => b.status === "PENDING").length;
    const scheduledMeets = bookings.filter((b) => b.status === "SCHEDULED").length;
    const completedMeets = bookings.filter((b) => b.status === "COMPLETED").length;
    const totalCoinsSpent = bookings.reduce((acc, b) => acc + Number(b.coinsSpent || 0), 0);
    const totalTopUpRevenue = topups.reduce((acc, p) => acc + Number(p.amount || 0), 0);

    return NextResponse.json({
      success: true,
      kpis: {
        totalRequests,
        pendingMeets,
        scheduledMeets,
        completedMeets,
        totalCoinsSpent,
        totalTopUpRevenue,
      },
      bookings,
      transactions,
      topups,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to fetch helper bookings." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const bookingId = String(body?.bookingId || "").trim();
    const action = String(body?.action || "").trim();
    const meetLink = String(body?.meetLink || "").trim();
    const scheduledDateTime = String(body?.scheduledDateTime || "").trim();
    const adminNotes = String(body?.adminNotes || "").trim();

    if (!bookingId) {
      return NextResponse.json({ success: false, error: "bookingId is required." }, { status: 400 });
    }

    const docRef = adminDb.collection("helper_bookings").doc(bookingId);
    const snap = await docRef.get();
    if (!snap.exists) {
      return NextResponse.json({ success: false, error: "Booking not found." }, { status: 404 });
    }

    const booking = snap.data() as any;
    const now = new Date().toISOString();

    if (action === "schedule") {
      if (!meetLink || !scheduledDateTime) {
        return NextResponse.json(
          { success: false, error: "Google Meet link and scheduled date/time are required." },
          { status: 400 }
        );
      }

      await docRef.set(
        {
          status: "SCHEDULED",
          meetLink,
          scheduledDateTime,
          adminNotes,
          updatedAt: now,
        },
        { merge: true }
      );

      // Email the student with the Meet Link & timing
      const html = wrapInBaseLayout({
        title: "Your Helper Session is Scheduled! | Botmartz",
        badge: "Helper Session",
        recipientEmail: booking.studentEmail,
        contentHtml: `
          <p style="margin:0 0 12px;color:#0f172a;font-size:15px;">Hi <strong>${sanitizeInput(booking.studentName || "Builder")}</strong>,</p>
          <p style="margin:0 0 16px;color:#334155;font-size:14px;line-height:1.6;">
            Your 1-on-1 <strong>${sanitizeInput(booking.categoryLabel)}</strong> session with <strong>${sanitizeInput(booking.helperName)}</strong> has been scheduled!
          </p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:16px;font-size:13px;color:#334155;line-height:1.8;">
            <strong>Date &amp; Time:</strong> ${sanitizeInput(scheduledDateTime)}<br/>
            <strong>Project / Topic:</strong> ${sanitizeInput(booking.projectTitle || "General")}<br/>
            <strong>Google Meet Link:</strong> <a href="${sanitizeInput(meetLink)}" style="color:#162774;font-weight:700;">${sanitizeInput(meetLink)}</a>
            ${adminNotes ? `<br/><strong>Note from Admin:</strong> ${sanitizeInput(adminNotes)}` : ""}
          </div>
          <p style="margin:0;color:#475569;font-size:13px;">Please join 5 minutes early with your GitHub repo / questions ready.</p>
        `,
      });

      if (booking.studentEmail) {
        emailProvider
          .sendEmail({
            to: booking.studentEmail,
            subject: `Meet Link Ready: ${booking.categoryLabel} with ${booking.helperName} | Botmartz`,
            html,
          })
          .catch(() => {});
      }

      return NextResponse.json({ success: true, status: "SCHEDULED" });
    }

    if (action === "complete") {
      await docRef.set({ status: "COMPLETED", updatedAt: now }, { merge: true });
      return NextResponse.json({ success: true, status: "COMPLETED" });
    }

    return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to update booking." }, { status: 500 });
  }
}
