import { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "Online AI Hackathons, Cohort Bootcamps & Buildathons — Botmartz",
  description:
    "Join online AI hackathons, LangGraph & RAG buildathons, and 45-day engineering cohort bootcamps. Register for team passes, ship production AI projects, and win cash prizes & referrals.",
  keywords: [
    "online AI hackathons India 2026",
    "AI hackathon registration",
    "AI buildathon India",
    "LangGraph multi-agent hackathon",
    "RAG AI hackathon",
    "student coding hackathon with certificate",
    "AI bootcamp cohort India",
    "Botmartz hackathons",
    "AI hackathon Hindi and English",
  ],
  alternates: { canonical: "/hackathons" },
  openGraph: {
    title: "Online AI Hackathons & Cohort Bootcamps | Botmartz",
    description:
      "Compete in production AI hackathons and cohort bootcamps. Ship real repos and earn verifiable credentials.",
    url: `${SITE_URL}/hackathons`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

const hackathonJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Botmartz Online AI Hackathons & Engineering Buildathons 2026",
  description:
    "Online AI engineering hackathons and cohort bootcamps for students and developers building LangGraph, RAG, and production AI systems.",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  organizer: {
    "@type": "Organization",
    name: "Botmartz AI Solution Pvt Ltd",
    url: SITE_URL,
  },
};

export default function HackathonsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hackathonJsonLd) }}
      />
      {children}
    </>
  );
}
