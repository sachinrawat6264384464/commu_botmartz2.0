import { NextRequest, NextResponse } from "next/server";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { calculateAwardedCoins, ProjectSubmissionRecord } from "@/lib/project-tiers";
import { fetchDocsFromFirestoreRest, saveDocToFirestoreRest } from "@/lib/firestore-rest";

const COLLECTION = "project_submissions";

export async function GET() {
  try {
    let submissions: ProjectSubmissionRecord[] = [];
    if (adminDb && hasAdminCredentials) {
      const snap = await adminDb.collection(COLLECTION).get();
      submissions = snap.docs.map((d) => d.data() as ProjectSubmissionRecord);
    } else {
      submissions = (await fetchDocsFromFirestoreRest(COLLECTION)) as ProjectSubmissionRecord[];
    }

    submissions.sort((a, b) => (b.submittedAt || b.startedAt || 0) - (a.submittedAt || a.startedAt || 0));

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
    const body = await req.json().catch(() => ({}));
    const id = String(body?.id || "").trim();
    const action = String(body?.action || "update_checks");
    if (!id) {
      return NextResponse.json({ success: false, error: "Submission ID is required." }, { status: 400 });
    }

    let current: ProjectSubmissionRecord | null = null;
    if (adminDb && hasAdminCredentials) {
      const snap = await adminDb.collection(COLLECTION).doc(id).get();
      if (snap.exists) current = snap.data() as ProjectSubmissionRecord;
    } else {
      const restDocs = await fetchDocsFromFirestoreRest(COLLECTION);
      const found = restDocs.find((d: any) => d.id === id);
      if (found) current = found as ProjectSubmissionRecord;
    }

    if (!current) {
      return NextResponse.json({ success: false, error: "Submission not found." }, { status: 404 });
    }

    const onTime = body?.onTime !== undefined ? Boolean(body.onTime) : Boolean(current.onTime);
    const isDeployed = body?.isDeployed !== undefined ? Boolean(body.isDeployed) : Boolean(current.isDeployed);
    const coinsAwarded = calculateAwardedCoins(current.baseCoins, onTime, isDeployed);

    if (action === "approve") {
      if (current.status === "APPROVED") {
        return NextResponse.json({ success: false, error: "Already approved." }, { status: 409 });
      }

      const now = Date.now();
      const certificateId = current.certificateId || `CERT-BM-${Math.floor(100000 + Math.random() * 900000)}`;
      const issueDate = new Date(now).toLocaleDateString("en-US", { month: "long", year: "numeric" });
      const email = current.userEmail.toLowerCase();

      const updatedFields = {
        onTime,
        isDeployed,
        coinsAwarded,
        status: "APPROVED" as const,
        approvedAt: now,
        certificateId,
      };

      const certRecord = {
        certificateId,
        name: current.userName || "Verified Builder",
        email,
        eventTitle: current.projectTitle || "Botmartz Production AI System",
        programTitle: current.projectTitle || "Botmartz Production AI System",
        track: current.selectedCategory || current.domain || "Production Engineering",
        projectId: current.projectId,
        submissionId: id,
        githubUrl: current.githubUrl || "",
        deployedUrl: current.deployedUrl || "",
        issueDate,
        issuer: "Soham Sharma • Botmartz AI Solutions",
        status: "Verified & Authentic",
        createdAt: new Date(now).toISOString(),
      };

      if (adminDb && hasAdminCredentials) {
        const ref = adminDb.collection(COLLECTION).doc(id);
        await ref.set(updatedFields, { merge: true });
        await adminDb.collection("certificates").doc(certificateId).set(certRecord, { merge: true });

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
      } else {
        await saveDocToFirestoreRest(COLLECTION, id, { ...current, ...updatedFields });
        await saveDocToFirestoreRest("certificates", certificateId, certRecord);
      }

      return NextResponse.json({
        success: true,
        coinsAwarded,
        certificateId,
        message: `Approved! ${coinsAwarded} Karma Coins credited & Certificate ${certificateId} issued to ${current.userName}.`,
      });
    }

    // Just update admin verification checks (onTime / isDeployed)
    const checkUpdates = { onTime, isDeployed, coinsAwarded };
    if (adminDb && hasAdminCredentials) {
      await adminDb.collection(COLLECTION).doc(id).set(checkUpdates, { merge: true });
    } else {
      await saveDocToFirestoreRest(COLLECTION, id, { ...current, ...checkUpdates });
    }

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
    if (!adminDb || !hasAdminCredentials) {
      return NextResponse.json({ success: false, error: "Admin SDK credentials required for deletion." }, { status: 500 });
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
