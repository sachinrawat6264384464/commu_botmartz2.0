import { Metadata } from "next";
import MeetupsEventsClient from "@/app/_components/MeetupsEventsClient";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "Every Sunday AI & Tech Meetups (Online & Offline Indore) — Botmartz",
  description:
    "Join Botmartz Every Sunday Meetups in Online & Offline (Indore) tracks. Limited 10–15 seats per session for live RAG/Agentic AI debugging, architecture reviews & builder networking.",
  keywords: [
    "Sunday tech meetup Indore",
    "AI developer meetups Indore",
    "online AI meetup India",
    "Indore developer networking",
    "Botmartz Sunday meetups",
    "limited seat coding meetup",
  ],
  alternates: { canonical: "/sunday-meetups" },
  openGraph: {
    title: "Every Sunday AI & Tech Meetups | Botmartz Community",
    description:
      "Separate Online & Offline Sunday Meetups with limited 10–15 seats, live seat counter, and Razorpay seat confirmation.",
    url: `${SITE_URL}/sunday-meetups`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

export default function SundayMeetupsPage() {
  return (
    <MeetupsEventsClient
      programType="meetup"
      badgeText="Every Sunday • Limited 10–15 Seats"
      heading="Every Sunday AI & Tech Meetups"
      subheading="Focused small-group Sunday sessions with separate Online and Offline (Indore) tracks. Book your seat early before the live seat limit fills up — receipt and joining info are sent straight to your email."
    />
  );
}
