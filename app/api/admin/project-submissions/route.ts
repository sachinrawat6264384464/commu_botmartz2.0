import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { calculateAwardedCoins, ProjectSubmissionRecord } from "@/lib/project-tiers";

const COLLECTION = "project_submissions";

export async function GET() {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const snap = await adminDb.collection(COLLECTION).get();
    const submissions: ProjectSubmissionRecord[] = snap.docs
      .map((d) => d.data() as ProjectSubmissionRecord)
      .sort((a, b) => (b.submittedAt || b.startedAt || 0) - (a.submittedAt || a.startedAt || 0));

    return NextResponse.json({
      success: true,
      submissions,
      counts: {
        all: submissions.length,
        inProgress: submissions.filter((s) => s.status === "IN_PROGRESS").length,
        waitingForApproval: submissions.filter((s) => s.status === "WAITING_FOR_APPROVAL").length,
        approved: submissions.filter((s) => s.status === "APPROVED").length,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to load submissions." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const id = String(body?.id || "").trim();
    const action = String(body?.action || "update_checks");
    if (!id) {
      return NextResponse.json({ success: false, error: "Submission ID is required." }, { status: 400 });
    }

    const ref = adminDb.collection(COLLECTION).doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return NextResponse.json({ success: false, error: "Submission not found." }, { status: 404 });
    }

    const current = snap.data() as ProjectSubmissionRecord;
    const onTime = body?.onTime !== undefined ? Boolean(body.onTime) : Boolean(current.onTime);
    const isDeployed = body?.isDeployed !== undefined ? Boolean(body.isDeployed) : Boolean(current.isDeployed);
    const coinsAwarded = calculateAwardedCoins(current.baseCoins, onTime, isDeployed);

    if (action === "approve") {
      if (current.status === "APPROVED") {
        return NextResponse.json({ success: false, error: "Already approved." }, { status: 409 });
      }

      const now = Date.now();
      await ref.set(
        {
          onTime,
          isDeployed,
          coinsAwarded,
          status: "APPROVED",
          approvedAt: now,
        },
        { merge: true }
      );

      // Credit Karma Coins to student_wallets + wallet_transactions + student_profiles
      const email = current.userEmail.toLowerCase();
      if (coinsAwarded > 0 && email) {
        await adminDb
          .collection("student_wallets")
          .doc(email)
          .set(
            {
              email,
              balance: FieldValue.increment(coinsAwarded),
              totalEarned: FieldValue.increment(coinsAwarded),
              updatedAt: new Date(now).toISOString(),
            },
            { merge: true }
          );

        await adminDb.collection("wallet_transactions").doc(`tx_proj_${id}`).set({
          email,
          type: "CREDIT",
          amount: coinsAwarded,
          reason: `Approved Project: ${current.projectTitle} (${current.difficulty})`,
          createdAt: new Date(now).toISOString(),
          timestamp: now,
        });

        const profSnap = await adminDb
          .collection("student_profiles")
          .where("email", "==", email)
          .limit(1)
          .get();
        if (!profSnap.empty) {
          await profSnap.docs[0].ref.set(
            { karmaCoins: FieldValue.increment(coinsAwarded) },
            { merge: true }
          );
        }
      }

      return NextResponse.json({
        success: true,
        coinsAwarded,
        message: `Approved! ${coinsAwarded} Karma Coins credited to ${current.userName}.`,
      });
    }

    // Just update admin verification checks (onTime / isDeployed)
    await ref.set({ onTime, isDeployed, coinsAwarded }, { merge: true });
    return NextResponse.json({
      success: true,
      coinsAwarded,
      message: "Verification checks updated.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Update failed." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!adminDb) {
      return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
    }
    const id = req.nextUrl.searchParams.get("id") || "";
    if (!id) {
      return NextResponse.json({ success: false, error: "ID is required." }, { status: 400 });
    }
    await adminDb.collection(COLLECTION).doc(id).delete();
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Delete failed." }, { status: 500 });
  }
}
