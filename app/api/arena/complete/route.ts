import { NextResponse } from "next/server";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";
import { adjustStudentWallet } from "@/lib/wallet";
import { fetchDocsFromFirestoreRest, saveDocToFirestoreRest } from "@/lib/firestore-rest";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { studentEmail, projectId, githubRepoUrl, summaryNotes } = body;

    if (!studentEmail || typeof studentEmail !== "string" || !studentEmail.trim()) {
      return NextResponse.json(
        { success: false, error: "Student email is required." },
        { status: 400 }
      );
    }

    if (!projectId || typeof projectId !== "string" || !projectId.trim()) {
      return NextResponse.json(
        { success: false, error: "Project ID is required." },
        { status: 400 }
      );
    }

    const cleanEmail = studentEmail.trim().toLowerCase();
    let projectTitle = "Arena Production System";
    let enrollmentDocId: string | null = null;
    const certificateId = `CERT-BM-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();

    if (adminDb && hasAdminCredentials) {
      try {
        const snap = await adminDb
          .collection("arena_enrollments")
          .where("email", "==", cleanEmail)
          .where("projectId", "==", projectId)
          .get();

        if (snap.empty) {
          return NextResponse.json(
            { success: false, error: "Active enrollment record not found for this project." },
            { status: 404 }
          );
        }

        const doc = snap.docs[0];
        enrollmentDocId = doc.id;
        const data = doc.data();
        projectTitle = data.projectTitle || projectTitle;
        const finalCertId = data.certificateId || certificateId;

        // 1. Update enrollment status to Completed with certificateId
        await doc.ref.update({
          status: "Completed",
          completedAt: nowIso,
          certificateId: finalCertId,
          githubRepoUrl: (githubRepoUrl || data.github || "").trim(),
          completionNotes: (summaryNotes || "").trim(),
          updatedAt: nowIso,
        });

        // 1b. Persist certificate to certificates collection
        await adminDb.collection("certificates").doc(finalCertId).set(
          {
            certificateId: finalCertId,
            name: data.name || data.displayName || "Verified Builder",
            email: cleanEmail,
            eventTitle: projectTitle,
            programTitle: projectTitle,
            projectId,
            issueDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
            issuer: "Soham Sharma • Botmartz AI Solutions",
            status: "Verified & Authentic",
            createdAt: nowIso,
          },
          { merge: true }
        );

        // 2. Update student profile completed projects list
        const profileQuery = await adminDb
          .collection("student_profiles")
          .where("email", "==", cleanEmail)
          .limit(1)
          .get();

        if (!profileQuery.empty) {
          const profileDoc = profileQuery.docs[0];
          const existingCompleted = profileDoc.data().completedProjectIds || [];
          if (!existingCompleted.includes(projectId)) {
            await profileDoc.ref.set(
              {
                completedProjectIds: [...existingCompleted, projectId],
                updatedAt: nowIso,
              },
              { merge: true }
            );
          }
        }
      } catch (dbErr: any) {
        console.error("Firestore project completion error:", dbErr);
      }
    } else {
      const restEnrollments = await fetchDocsFromFirestoreRest("arena_enrollments");
      const match = restEnrollments.find(
        (e: any) => String(e.email || "").toLowerCase() === cleanEmail && e.projectId === projectId
      );
      if (match) {
        enrollmentDocId = match.id;
        projectTitle = match.projectTitle || projectTitle;
        const finalCertId = match.certificateId || certificateId;
        await saveDocToFirestoreRest("arena_enrollments", match.id, {
          ...match,
          status: "Completed",
          completedAt: nowIso,
          certificateId: finalCertId,
          githubRepoUrl: (githubRepoUrl || match.github || "").trim(),
          completionNotes: (summaryNotes || "").trim(),
          updatedAt: nowIso,
        });
        await saveDocToFirestoreRest("certificates", finalCertId, {
          certificateId: finalCertId,
          name: match.name || match.displayName || "Verified Builder",
          email: cleanEmail,
          eventTitle: projectTitle,
          programTitle: projectTitle,
          projectId,
          issueDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
          issuer: "Soham Sharma • Botmartz AI Solutions",
          status: "Verified & Authentic",
          createdAt: nowIso,
        });
      }
    }

    // 3. Award +500 Karma Coins Project Completion Bonus
    const walletResult = await adjustStudentWallet(
      cleanEmail,
      500,
      "EARN",
      `Completed Production PRD (+500 Bonus): ${projectTitle}`,
      projectId
    );

    return NextResponse.json({
      success: true,
      message: `🎉 Congratulations! "${projectTitle}" marked as Completed! +500 Karma Coins awarded to your wallet. Your slot is now freed for your next Arena PRD!`,
      projectTitle,
      newBalance: walletResult.newBalance,
      enrollmentDocId,
    });
  } catch (err: any) {
    console.error("Project completion route error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to mark project as completed." },
      { status: 500 }
    );
  }
}
