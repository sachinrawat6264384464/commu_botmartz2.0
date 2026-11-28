import { Metadata } from "next";
import MeetupsEventsClient from "@/app/_components/MeetupsEventsClient";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "Industry Expert AI Events & Masterclasses (Online & Offline) — Botmartz",
  description:
    "Register for limited-seat (15–20 seats) Industry Expert Events in Online & Offline (Indore) tracks covering Enterprise RAG, Multi-Agent LLMOps & Cloud Systems.",
  keywords: [
    "industry expert AI events India",
    "Indore tech expert masterclass",
    "Enterprise RAG expert session",
    "LLMOps live event India",
    "Botmartz expert events",
  ],
  alternates: { canonical: "/expert-events" },
  openGraph: {
    title: "Industry Expert AI Events & Masterclasses | Botmartz",
    description:
      "Limited 15–20 seat Online & Offline events led by industry AI architects and senior engineers.",
    url: `${SITE_URL}/expert-events`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

export default function ExpertEventsPage() {
  return (
    <MeetupsEventsClient
      programType="expert_event"
      badgeText="Industry Experts • Limited 15–20 Seats"
      heading="Events with Industry Experts"
      subheading="Deep-dive technical sessions hosted with senior AI & Cloud architects across separate Online and Offline tracks. Strictly capped at 15–20 seats for direct interaction and live Q&A."
    />
  );
}
