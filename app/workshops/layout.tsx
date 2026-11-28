import { Metadata } from "next";
import { TRAINING_WORKSHOP_KEYWORDS } from "@/lib/seo-keywords";

export const metadata: Metadata = {
  title: "Hands-on AI Bootcamps, Industry Training & Python Cohorts — Botmartz Workshops",
  description:
    "Intensive, industry-ready hands-on live coding workshops on Python, FastAPI, Agentic AI, LangGraph, and hybrid RAG architectures for students and working developers.",
  keywords: TRAINING_WORKSHOP_KEYWORDS,
  alternates: { canonical: "/workshops" },
  openGraph: {
    title: "Hands-on AI Bootcamps & Workshops | Botmartz",
    description: "Live interactive coding cohorts on LangGraph and production RAG pipelines.",
    url: "https://community.botmartz.com/workshops",
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

const workshopJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Botmartz Live Hands-on AI & Python Production Workshops",
  description:
    "Live interactive coding workshops on Python Production Engineering, Enterprise RAG Architecture, Agentic LangGraph Workflows, and LLMOps.",
  provider: {
    "@type": "Organization",
    name: "Botmartz AI Solution Pvt Ltd",
    url: SITE_URL,
  },
  offers: {
    "@type": "Offer",
    price: "699",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
};

export default function WorkshopsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workshopJsonLd) }}
      />
      {children}
    </>
  );
}
