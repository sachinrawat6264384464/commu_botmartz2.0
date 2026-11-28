import { Metadata } from "next";
import { RAG_AGENTIC_KEYWORDS } from "@/lib/seo-keywords";

export const metadata: Metadata = {
  title: "AI Engineering Arena & Production System PRDs — Botmartz",
  description:
    "Browse 59+ production AI system PRDs across Generative AI, Agentic AI, LangGraph, Enterprise RAG, Python, Defence, FinTech, and Systems. Ship daily GitHub commits and build your AI engineering portfolio.",
  keywords: RAG_AGENTIC_KEYWORDS,
  alternates: { canonical: "/arena" },
  openGraph: {
    title: "AI Engineering Arena & Production System PRDs | Botmartz",
    description:
      "Pick a production AI PRD, ship daily GitHub proof-of-work, and build a recruiter-ready AI engineering portfolio.",
    url: `${process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com"}/arena`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

export default function ArenaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
