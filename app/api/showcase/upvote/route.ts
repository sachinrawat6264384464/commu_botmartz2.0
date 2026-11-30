import { NextResponse } from "next/server";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";
import { fetchDocsFromFirestoreRest, saveDocToFirestoreRest } from "@/lib/firestore-rest";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { id, delta } = body;

    if (!id || typeof id !== "string") {
      return NextResponse.json({ success: false, error: "Project ID is required." }, { status: 400 });
    }

    const change = delta === -1 ? -1 : 1;

    if (adminDb && hasAdminCredentials && !id.startsWith("proj-")) {
      try {
        const docRef = adminDb.collection("showcase").doc(id);
        const docSnap = await docRef.get();
        if (docSnap.exists) {
          const currentVotes = docSnap.data()?.upvotes || 0;
          const newVotes = Math.max(0, currentVotes + change);
          await docRef.update({
            upvotes: newVotes,
            updatedAt: new Date().toISOString()
          });
          return NextResponse.json({ success: true, upvotes: newVotes });
        }
      } catch (dbErr) {
        console.warn("Firestore showcase upvote update error:", dbErr);
      }
    } else if (!id.startsWith("proj-")) {
      const restDocs = await fetchDocsFromFirestoreRest("showcase");
      const target = restDocs.find((d: any) => d.id === id);
      if (target) {
        const newVotes = Math.max(0, (typeof target.upvotes === "number" ? target.upvotes : 0) + change);
        await saveDocToFirestoreRest("showcase", id, {
          ...target,
          upvotes: newVotes,
          updatedAt: new Date().toISOString()
        });
        return NextResponse.json({ success: true, upvotes: newVotes });
      }
    }

    return NextResponse.json({ success: true, message: "Upvote acknowledged" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Failed to update upvote" }, { status: 500 });
  }
}
