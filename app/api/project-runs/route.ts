import { NextRequest, NextResponse } from "next/server";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";
import { getTierConfig, ProjectSubmissionRecord } from "@/lib/project-tiers";
import { fetchDocsFromFirestoreRest, saveDocToFirestoreRest } from "@/lib/firestore-rest";

const COLLECTION = "project_submissions";

export async function GET(req: NextRequest) {
  try {
    const email = String(req.nextUrl.searchParams.get("email") || "").trim().toLowerCase();
    if (!email) {
      return NextResponse.json({ success: false, error: "Email is required." }, { status: 400 });
    }

    let runs: ProjectSubmissionRecord[] = [];
    if (adminDb && hasAdminCredentials) {
      const snap = await adminDb.collection(COLLECTION).where("userEmail", "==", email).get();
      runs = snap.docs.map((d) => d.data() as ProjectSubmissionRecord);
    } else {
      const restDocs = await fetchDocsFromFirestoreRest(COLLECTION);
      runs = restDocs.filter((d: any) => String(d.userEmail || "").toLowerCase() === email) as ProjectSubmissionRecord[];
    }

    runs.sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
    return NextResponse.json({ success: true, runs });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to load runs." }, { status: 500 });
  }
}

// Start a project now
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const userEmail = String(body?.userEmail || "").trim().toLowerCase();
    const userName = String(body?.userName || "Builder").trim();
    const projectId = String(body?.projectId || "").trim();
    const projectTitle = String(body?.projectTitle || "").trim();
    const domain = String(body?.domain || "AI Systems").trim();
    const difficulty = String(body?.difficulty || "Intermediate").trim();

    if (!userEmail || !projectId || !projectTitle) {
      return NextResponse.json(
        { success: false, error: "User email, projectId, and projectTitle are required." },
        { status: 400 }
      );
    }

    let existingRun: ProjectSubmissionRecord | null = null;
    if (adminDb && hasAdminCredentials) {
      const existingSnap = await adminDb
        .collection(COLLECTION)
        .where("userEmail", "==", userEmail)
        .where("projectId", "==", projectId)
        .limit(1)
        .get();
      if (!existingSnap.empty) {
        existingRun = existingSnap.docs[0].data() as ProjectSubmissionRecord;
      }
    } else {
      const restDocs = await fetchDocsFromFirestoreRest(COLLECTION);
      const found = restDocs.find(
        (d: any) => String(d.userEmail || "").toLowerCase() === userEmail && d.projectId === projectId
      );
      if (found) existingRun = found as ProjectSubmissionRecord;
    }

    if (existingRun) {
      return NextResponse.json({
        success: true,
        alreadyStarted: true,
        run: existingRun,
        message: "You have already started this project! Open your Profile → Projects to track or submit it.",
      });
    }

    const cfg = getTierConfig(difficulty);
    const now = Date.now();
    const deadlineAt = now + cfg.days * 24 * 60 * 60 * 1000;
    const id = `PRUN_${now}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const record: ProjectSubmissionRecord = {
      id,
      userName,
      userEmail,
      projectId,
      projectTitle,
      domain,
      difficulty: cfg.tier,
      selectedCategory: domain,
      timeLimitDays: cfg.days,
      baseCoins: cfg.baseCoins,
      startedAt: now,
      deadlineAt,
      onTime: true,
      isDeployed: false,
      coinsAwarded: 0,
      status: "IN_PROGRESS",
    };

    if (adminDb && hasAdminCredentials) {
      await adminDb.collection(COLLECTION).doc(id).set(record);
    } else {
      await saveDocToFirestoreRest(COLLECTION, id, record);
    }

    return NextResponse.json({
      success: true,
      run: record,
      message: `Project started! You have ${cfg.days} days to complete & submit it.`,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Failed to start project." }, { status: 500 });
  }
}

// Submit project (GitHub + optional Deployed URL + Category) from User Profile
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const id = String(body?.id || "").trim();
    const userEmail = String(body?.userEmail || "").trim().toLowerCase();
    const githubUrl = String(body?.githubUrl || "").trim();
    const deployedUrl = String(body?.deployedUrl || "").trim();
    const selectedCategory = String(body?.selectedCategory || "").trim();

    if (!id || !userEmail || !githubUrl) {
      return NextResponse.json(
        { success: false, error: "Submission ID, email, and GitHub repository link are required." },
        { status: 400 }
      );
    }

    let existing: ProjectSubmissionRecord | null = null;
    if (adminDb && hasAdminCredentials) {
      const ref = adminDb.collection(COLLECTION).doc(id);
      const snap = await ref.get();
      if (snap.exists) existing = snap.data() as ProjectSubmissionRecord;
    } else {
      const restDocs = await fetchDocsFromFirestoreRest(COLLECTION);
      const found = restDocs.find((d: any) => d.id === id);
      if (found) existing = found as ProjectSubmissionRecord;
    }

    if (!existing) {
      return NextResponse.json({ success: false, error: "Project run not found." }, { status: 404 });
    }

    if (existing.userEmail.toLowerCase() !== userEmail) {
      return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 403 });
    }

    const submittedAt = Date.now();
    const onTime = submittedAt <= Number(existing.deadlineAt || 0);
    const isDeployed = Boolean(deployedUrl && deployedUrl.startsWith("http"));

    const updates: Partial<ProjectSubmissionRecord> = {
      githubUrl,
      deployedUrl,
      selectedCategory: selectedCategory || existing.selectedCategory || existing.domain,
      submittedAt,
      onTime,
      isDeployed,
      status: "WAITING_FOR_APPROVAL",
    };

    const merged = { ...existing, ...updates };
    if (adminDb && hasAdminCredentials) {
      await adminDb.collection(COLLECTION).doc(id).set(updates, { merge: true });
    } else {
      await saveDocToFirestoreRest(COLLECTION, id, merged);
    }

    return NextResponse.json({
      success: true,
      run: merged,
      message: "Project submitted! Status is now Awaiting Approval.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || "Submit failed." }, { status: 500 });
  }
}
