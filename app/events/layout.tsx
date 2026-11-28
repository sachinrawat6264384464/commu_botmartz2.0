import { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "AI Summits, Tech Events in Indore, Meetups & Hackathons — Botmartz Events",
  description:
    "Explore upcoming tech events in Indore, AI Frontier Summits, Cloud & DevOps meetups, developer networking, and online hackathons for students and IT professionals.",
  keywords: [
    "AI events 2026",
    "upcoming tech events in Indore 2026",
    "upcoming tech events in Indore for students",
    "best tech community in Indore",
    "Artificial Intelligence Community Indore",
    "AI Developer Meetups Indore",
    "Indore technology events",
    "Indore startup networking",
    "Cloud computing events in Indore",
    "DevOps Community Indore",
    "Indore tech summit 2026",
    "developer conferences in Indore 2026",
    "free seminars in Indore",
    "free developer meetups in Indore",
    "upcoming hackathons in India 2026",
    "upcoming online hackathons in India 2026",
    "India Agentic AI Open hackathon",
    "AI Frontier summit",
    "Indore AI meetup",
    "developer meetup Indore",
    "AI engineering conferences",
    "hackathon registration 2026",
  ],
  alternates: { canonical: "/events" },
  openGraph: {
    title: "AI Summits, Indore Tech Events & Engineering Meetups | Botmartz",
    description: "Flagship AI conferences, Indore developer meetups, Cloud/DevOps sessions, and technical summits.",
    url: `${SITE_URL}/events`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

const eventsFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where do software developers meet in Indore and which are the best AI communities to join?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Software developers, AI engineers, and startup founders in Indore connect through Botmartz Community, Indore AI & Tech Meetups, and GDG/Cloud events—featuring hands-on LangGraph, RAG, Cloud, and full-stack workshops alongside online hackathons.",
      },
    },
    {
      "@type": "Question",
      name: "How to find upcoming technology events and free developer meetups near Indore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can browse upcoming AI summits, coding workshops, hackathons, and developer networking sessions in Indore directly on the Botmartz Events portal at community.botmartz.com/events.",
      },
    },
  ],
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsFaqJsonLd) }}
      />
      {children}
    </>
  );
}
