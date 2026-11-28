import { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "Custom AI Agent & Enterprise RAG Development Services — Botmartz",
  description:
    "Book custom AI engineering services for startups and enterprises: LangGraph multi-agent systems, Enterprise RAG pipelines, Python FastAPI backends, AI automation, and architecture consulting.",
  keywords: [
    "custom AI agent development services",
    "enterprise RAG development company India",
    "LangGraph consulting services",
    "AI automation services for startups",
    "hire AI engineers India",
    "AI development agency Indore",
    "LLM integration services",
    "Python FastAPI AI backend development",
    "Botmartz AI services",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Custom AI Agent & RAG Development Services | Botmartz",
    description:
      "Book production AI Agent, Enterprise RAG, and LLM automation services with Botmartz AI Solution.",
    url: `${SITE_URL}/services`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Botmartz AI Engineering & Automation Services",
  description:
    "Custom Enterprise RAG pipelines, LangGraph multi-agent orchestration, LLM automation, and full-stack AI product development for startups and enterprises.",
  url: `${SITE_URL}/services`,
  areaServed: ["Indore", "India", "Global"],
  provider: {
    "@type": "Organization",
    name: "Botmartz AI Solution Pvt Ltd",
    url: SITE_URL,
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {children}
    </>
  );
}
