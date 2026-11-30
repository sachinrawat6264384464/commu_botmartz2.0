import { NextResponse } from "next/server";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";
import { adjustStudentWallet } from "@/lib/wallet";
import { addDocToFirestoreRest, fetchDocsFromFirestoreRest, saveDocToFirestoreRest } from "@/lib/firestore-rest";

function normalizeDiscussion(id: string, data: Record<string, any>) {
  const rawAuthor = data.author;
  const authorObj = typeof rawAuthor === "object" && rawAuthor !== null
    ? {
        name: rawAuthor.name || "Community Builder",
        handle: rawAuthor.handle || `@${(rawAuthor.email || "builder").split("@")[0]}`,
        role: rawAuthor.role || "AI Builder",
        avatarBg: rawAuthor.avatarBg || "from-[#162774] to-blue-700",
        github: rawAuthor.github || "",
        discord: rawAuthor.discord || "",
        email: rawAuthor.email || data.authorEmail || ""
      }
    : {
        name: typeof rawAuthor === "string" ? rawAuthor : "Community Builder",
        handle: `@${(data.authorEmail || "builder").split("@")[0]}`,
        role: "AI Builder",
        avatarBg: "from-[#162774] to-blue-700",
        github: "",
        discord: "",
        email: data.authorEmail || ""
      };

  const rawTags = data.tags;
  const tagsArray = Array.isArray(rawTags)
    ? rawTags.map((t: any) => String(t).trim()).filter(Boolean)
    : typeof rawTags === "string"
    ? rawTags.split(",").map((t: string) => t.trim()).filter(Boolean)
    : ["Discussion"];

  const rawComments = data.commentsList;
  const commentsArray = Array.isArray(rawComments)
    ? rawComments.map((c: any, idx: number) => {
        const cAuthorName =
          typeof c.author === "object" && c.author !== null
            ? c.author.name || "Builder"
            : typeof c.author === "string"
              ? c.author
              : "Builder";
        const cAuthorHandle =
          typeof c.author === "object" && c.author !== null
            ? c.author.handle || "@builder"
            : c.handle || "@builder";
        return {
          id: c.id || `c-${idx}`,
          author: cAuthorName,
          handle: cAuthorHandle,
          text: c.text || c.content || "",
          timeAgo: c.timeAgo || "Recently",
        };
      })
    : [];

  return {
    id,
    title: data.title || "Untitled Discussion",
    content: data.content || "",
    channel: data.channel || "all",
    tags: tagsArray.length > 0 ? tagsArray : ["General"],
    author: authorObj,
    upvotes: typeof data.upvotes === "number" ? data.upvotes : 0,
    replies: typeof data.replies === "number" ? data.replies : commentsArray.length,
    commentsList: commentsArray,
    timeAgo: data.timeAgo || "Recently",
    isHot: Boolean(data.isHot),
    createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt || new Date().toISOString()
  };
}

export async function GET(request: Request) {
  try {
    let discussions: any[] = [];

    if (adminDb && hasAdminCredentials) {
      try {
        const snap = await adminDb.collection("discussions").orderBy("createdAt", "desc").limit(50).get();
        discussions = snap.docs.map(d => normalizeDiscussion(d.id, d.data()));
      } catch (dbErr) {
        console.warn("Discussions GET Admin fallback:", dbErr);
      }
    }

    if (discussions.length === 0) {
      const restDocs = await fetchDocsFromFirestoreRest("discussions");
      discussions = restDocs
        .map((d: any) => normalizeDiscussion(d.id, d))
        .sort((a: any, b: any) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))
        .slice(0, 50);
    }

    return NextResponse.json({ discussions });
  } catch (err: any) {
    return NextResponse.json({ discussions: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { action, postId, title, content, channel, tags, author, comment } = body;

    // ACTION 1: UPVOTE A DISCUSSION (+1 Karma Coin to Author)
    if (action === "UPVOTE") {
      if (!postId) {
        return NextResponse.json({ error: "postId is required for upvote." }, { status: 400 });
      }
      if (adminDb && hasAdminCredentials) {
        const docRef = adminDb.collection("discussions").doc(postId);
        const snap = await docRef.get();
        if (!snap.exists) {
          return NextResponse.json({ error: "Discussion post not found." }, { status: 404 });
        }
        const postData = snap.data();
        const currentUpvotes = (postData?.upvotes || 0) + 1;
        await docRef.update({
          upvotes: currentUpvotes,
          updatedAt: new Date().toISOString()
        });

        const authorEmail = postData?.author?.email || postData?.authorEmail;
        if (authorEmail) {
          await adjustStudentWallet(authorEmail, 1, "EARN", `Received Upvote on Discussion: ${postData?.title?.slice(0, 30)}...`, postId).catch(() => null);
        }

        return NextResponse.json({ success: true, upvotes: currentUpvotes });
      }

      const restDocs = await fetchDocsFromFirestoreRest("discussions");
      const target = restDocs.find((d: any) => d.id === postId);
      if (!target) {
        return NextResponse.json({ error: "Discussion post not found." }, { status: 404 });
      }
      const nextUpvotes = (typeof target.upvotes === "number" ? target.upvotes : 0) + 1;
      await saveDocToFirestoreRest("discussions", postId, {
        ...target,
        upvotes: nextUpvotes,
        updatedAt: new Date().toISOString()
      });
      return NextResponse.json({ success: true, upvotes: nextUpvotes });
    }

    // ACTION 2: REPLY / COMMENT ON A DISCUSSION (+3 Karma Coins to Commenter)
    if (action === "REPLY") {
      if (!postId || !comment || !comment.content) {
        return NextResponse.json({ error: "postId and comment content are required." }, { status: 400 });
      }
      const newComment = {
        id: `comment_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        content: comment.content.trim(),
        author: {
          name: comment.author?.name || "Community Builder",
          handle: comment.author?.handle || "@builder",
          email: comment.author?.email || ""
        },
        createdAt: new Date().toISOString()
      };

      if (adminDb && hasAdminCredentials) {
        const docRef = adminDb.collection("discussions").doc(postId);
        const snap = await docRef.get();
        if (!snap.exists) {
          return NextResponse.json({ error: "Discussion post not found." }, { status: 404 });
        }

        const postData = snap.data();
        const existingComments = postData?.commentsList || [];
        const updatedComments = [...existingComments, newComment];

        await docRef.update({
          commentsList: updatedComments,
          replies: updatedComments.length,
          updatedAt: new Date().toISOString()
        });

        if (comment.author?.email) {
          await adjustStudentWallet(comment.author.email, 3, "EARN", `Commented on Discussion: ${postData?.title?.slice(0, 30)}...`, postId).catch(() => null);
        }

        return NextResponse.json({ success: true, comment: newComment, totalReplies: updatedComments.length });
      }

      const restDocs = await fetchDocsFromFirestoreRest("discussions");
      const target = restDocs.find((d: any) => d.id === postId);
      if (!target) {
        return NextResponse.json({ error: "Discussion post not found." }, { status: 404 });
      }
      const existingComments = Array.isArray(target.commentsList) ? target.commentsList : [];
      const updatedComments = [...existingComments, newComment];
      await saveDocToFirestoreRest("discussions", postId, {
        ...target,
        commentsList: updatedComments,
        replies: updatedComments.length,
        updatedAt: new Date().toISOString()
      });
      return NextResponse.json({ success: true, comment: newComment, totalReplies: updatedComments.length });
    }

    // ACTION 3: CREATE NEW DISCUSSION THREAD (+5 Karma Coins to Author)
    if (!title || !content) {
      return NextResponse.json({ error: "Title and content required" }, { status: 400 });
    }

    const newPost = {
      title: title.trim(),
      content: content.trim(),
      channel: channel || "general",
      tags: tags || [],
      author: {
        name: author?.name || "Community Member",
        handle: author?.handle || "@builder",
        role: author?.role || "AI Builder",
        email: author?.email || ""
      },
      upvotes: 1,
      replies: 0,
      commentsList: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (adminDb && hasAdminCredentials) {
      const docRef = await adminDb.collection("discussions").add(newPost);
      if (author?.email) {
        await adjustStudentWallet(author.email, 5, "EARN", `Started Discussion Topic: ${title.slice(0, 30)}...`, docRef.id).catch(() => null);
      }
      return NextResponse.json({ success: true, id: docRef.id, newPost });
    }

    const restId = await addDocToFirestoreRest("discussions", newPost);
    return NextResponse.json({ success: true, id: restId || `disc-${Date.now()}`, newPost });
  } catch (err: any) {
    console.error("Discussion POST error:", err);
    return NextResponse.json({ error: err.message || "Failed to process discussion action." }, { status: 500 });
  }
}
