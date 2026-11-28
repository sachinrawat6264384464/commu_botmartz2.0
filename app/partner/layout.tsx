import { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://community.botmartz.com";

export const metadata: Metadata = {
  title: "Partner With Botmartz — Hiring Partners, College & Campus Tie-Ups",
  description:
    "Partner with Botmartz Community for verified AI engineering talent hiring, college campus AI workshops, 45-day industrial training cohorts, and hackathon sponsorships.",
  keywords: [
    "hire verified AI engineers India",
    "campus AI workshop partnership",
    "college industrial training tie-up",
    "AI hackathon sponsorship India",
    "B2B tech community partnership",
    "Indore college tech training partner",
    "Botmartz hiring partners",
  ],
  alternates: { canonical: "/partner" },
  openGraph: {
    title: "Partner With Botmartz — Hiring & Campus Partnerships",
    description:
      "Collaborate with Botmartz for verified AI builder hiring, campus bootcamps, and industrial training programs.",
    url: `${SITE_URL}/partner`,
    images: [{ url: "/logo.png", width: 1200, height: 630 }],
  },
};

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
