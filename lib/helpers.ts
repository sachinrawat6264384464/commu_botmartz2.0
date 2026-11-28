export type HelpCategoryId =
  | "MOCK_INTERVIEW"
  | "PROJECT_DOUBTS"
  | "PROJECT_COMPLETION"
  | "PRD_WALKTHROUGH";

export interface HelpCategory {
  id: HelpCategoryId;
  label: string;
  shortLabel: string;
  coins: number;
  duration: string;
  description: string;
}

export interface HelperProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarInitials: string;
  expertise: string[];
  categories: HelpCategoryId[];
  bio: string;
  availability: string;
}

export interface CoinTopupPack {
  id: string;
  name: string;
  coins: number;
  priceInr: number;
  badge?: string;
  description: string;
}

export interface HelperBookingRecord {
  bookingId: string;
  studentEmail: string;
  studentName: string;
  helperId: string;
  helperName: string;
  helperRole: string;
  categoryId: HelpCategoryId;
  categoryLabel: string;
  projectTitle: string;
  preferredSlot: string;
  notes: string;
  coinsSpent: number;
  status: "PENDING" | "SCHEDULED" | "COMPLETED";
  meetLink?: string;
  scheduledDateTime?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "PRD_WALKTHROUGH",
    label: "Project PRD Walkthrough",
    shortLabel: "PRD Guidance",
    coins: 50,
    duration: "25 mins",
    description: "Understand what to build, architecture breakdown, folder structure, and tech stack setup before starting.",
  },
  {
    id: "PROJECT_DOUBTS",
    label: "Project Doubt Solving",
    shortLabel: "Doubt Solving",
    coins: 60,
    duration: "30 mins",
    description: "Live 1-on-1 debugging for API errors, database schema issues, LangGraph/RAG bugs, or auth blockers.",
  },
  {
    id: "MOCK_INTERVIEW",
    label: "Mock Interview Prep",
    shortLabel: "Mock Interview",
    coins: 120,
    duration: "45 mins",
    description: "Full technical & system design mock interview with actionable feedback on your project defense.",
  },
  {
    id: "PROJECT_COMPLETION",
    label: "Project Completion & Deploy Help",
    shortLabel: "Completion & Deploy",
    coins: 150,
    duration: "60 mins",
    description: "End-to-end help to finish pending features, deploy live on Vercel/Cloud, and prepare for submission.",
  },
];

export const EXPERT_HELPERS: HelperProfile[] = [
  {
    id: "helper-soham",
    name: "Soham Sharma",
    role: "Founder & Principal AI Architect",
    company: "Botmartz AI",
    avatarInitials: "SS",
    expertise: ["System Design", "LangGraph", "Production AI", "Mock Interviews"],
    categories: ["MOCK_INTERVIEW", "PROJECT_COMPLETION", "PRD_WALKTHROUGH"],
    bio: "Helps builders design production architectures, defend system choices in interviews, and ship full-stack AI apps.",
    availability: "Evenings & Weekends",
  },
  {
    id: "helper-ananya",
    name: "Ananya Verma",
    role: "Senior Full-Stack & Cloud Engineer",
    company: "CloudScale Systems",
    avatarInitials: "AV",
    expertise: ["Next.js", "Firebase", "PostgreSQL", "Vercel & Docker Deploy"],
    categories: ["PROJECT_DOUBTS", "PROJECT_COMPLETION", "PRD_WALKTHROUGH"],
    bio: "Specializes in unblocking backend/API bugs, database design, and getting projects deployed live before deadlines.",
    availability: "Daily 6 PM – 10 PM IST",
  },
  {
    id: "helper-rohan",
    name: "Rohan Kulkarni",
    role: "ML & Agentic Workflows Lead",
    company: "NeuralOps",
    avatarInitials: "RK",
    expertise: ["RAG Pipelines", "FastAPI", "Vector DBs", "LLM Evaluation"],
    categories: ["PROJECT_DOUBTS", "PRD_WALKTHROUGH", "MOCK_INTERVIEW"],
    bio: "Guides builders through AI/ML PRDs, vector search tuning, and ML engineering interview rounds.",
    availability: "Tue, Thu & Weekends",
  },
  {
    id: "helper-meera",
    name: "Meera Nair",
    role: "Staff Backend & Interview Coach",
    company: "FinCore Tech",
    avatarInitials: "MN",
    expertise: ["DSA & System Design", "Microservices", "Resume & Project Pitch"],
    categories: ["MOCK_INTERVIEW", "PROJECT_DOUBTS"],
    bio: "Conducts realistic mock interviews focused on how you explain your deployed projects to hiring managers.",
    availability: "Mon, Wed, Fri & Sat",
  },
];

export const COIN_TOPUP_PACKS: CoinTopupPack[] = [
  {
    id: "pack-starter",
    name: "Starter Pack",
    coins: 100,
    priceInr: 99,
    description: "Good for 1–2 PRD walkthroughs or doubt-solving sessions.",
  },
  {
    id: "pack-builder",
    name: "Builder Pack",
    coins: 300,
    priceInr: 249,
    badge: "Most Popular",
    description: "Enough for 2 Mock Interviews + Project Doubt sessions.",
  },
  {
    id: "pack-pro",
    name: "Pro Shipper Pack",
    coins: 700,
    priceInr: 499,
    badge: "Best Value",
    description: "Ideal for full project completion support, mock interviews, and PRD guidance.",
  },
  {
    id: "pack-founder",
    name: "Founder Sprint Pack",
    coins: 1500,
    priceInr: 999,
    description: "Maximum Karma Coins for intensive interview prep & multi-project shipping.",
  },
];

export function getHelpCategory(id: string): HelpCategory | undefined {
  return HELP_CATEGORIES.find((c) => c.id === id);
}

export function getHelperProfile(id: string): HelperProfile | undefined {
  return EXPERT_HELPERS.find((h) => h.id === id);
}

export function getCoinPack(id: string): CoinTopupPack | undefined {
  return COIN_TOPUP_PACKS.find((p) => p.id === id);
}

