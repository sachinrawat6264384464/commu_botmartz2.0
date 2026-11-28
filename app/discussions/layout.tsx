import { Metadata } from "next";
import { DOUBTS_COMMUNITY_KEYWORDS } from "@/lib/seo-keywords";

export const metadata: Metadata = {
  title: "AI Engineering Discussions, Tech Doubts & Builder Forum — Botmartz",
  description:
    "Solve tech doubts and join discussions on AI Agents, Enterprise RAG, Python, LangGraph state machines, MCP plugins, and prompt evaluation benchmarks with senior AI engineers.",
  keywords: DOUBTS_COMMUNITY_KEYWORDS,
  alternates: { canonical: "/discussions" },
  openGraph: {
    title: "AI Engineering Discussions & Community Forum | Botmartz",
    description: "Multi-channel technical discussions for AI engineers, prompt researchers, and open-source contributors.",
    url: "https://community.botmartz.com/discussions",
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

export default function DiscussionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
