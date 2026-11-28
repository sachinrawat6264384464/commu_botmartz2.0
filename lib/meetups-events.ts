export type SessionProgramType = "meetup" | "expert_event";
export type SessionMode = "ONLINE" | "OFFLINE";
export type RsvpStatus = "YES" | "NO";

export interface MeetupsEventsConfig {
  paymentEnabled: boolean;
  updatedAt?: number;
}

export interface ManagedSession {
  id: string;
  programType: SessionProgramType;
  mode: SessionMode;
  title: string;
  topic: string;
  description: string;
  speakerName: string;
  speakerRole: string;
  scheduleTiming: string;
  duration: string;
  venueOrPlatform: string;
  joinLink?: string;
  seatLimit: number;
  registeredCount?: number;
  yesCount?: number;
  noCount?: number;
  price: number;
  status: "OPEN" | "FULL" | "COMPLETED";
  createdAt: number;
  updatedAt: number;
}

export interface SessionRegistration {
  registrationId: string;
  sessionId: string;
  programType: SessionProgramType;
  mode: SessionMode;
  sessionTitle: string;
  topic: string;
  scheduleTiming: string;
  rsvpStatus: RsvpStatus;
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  amountPaid: number;
  currency: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  ticketCode: string;
  receiptNumber: string;
  registeredAt: number;
}

export function getCollectionsForType(programType: SessionProgramType) {
  if (programType === "expert_event") {
    return {
      sessionsCol: "expert_event_sessions",
      registrationsCol: "expert_event_registrations",
    };
  }
  return {
    sessionsCol: "sunday_meetup_sessions",
    registrationsCol: "sunday_meetup_registrations",
  };
}

export const INITIAL_SUNDAY_MEETUPS: ManagedSession[] = [
  {
    id: "sm-online-01",
    programType: "meetup",
    mode: "ONLINE",
    title: "Sunday AI Builders Circle (Online)",
    topic: "Agentic RAG Debugging, Prompt Evals & Live Project Showcases",
    description:
      "Interactive every-Sunday online meetup for AI engineers & students. Bring your LangGraph/RAG blockers, review live architectures, and network with builders across India.",
    speakerName: "Soham Sharma & Ritik Motwani",
    speakerRole: "Botmartz Core Engineering Team",
    scheduleTiming: "Every Sunday • 11:00 AM – 12:30 PM IST",
    duration: "90 Mins Live",
    venueOrPlatform: "Live Online (Link sent via email before session)",
    joinLink: "",
    seatLimit: 15,
    price: 199,
    status: "OPEN",
    createdAt: 1760000001000,
    updatedAt: 1760000001000,
  },
  {
    id: "sm-offline-01",
    programType: "meetup",
    mode: "OFFLINE",
    title: "Indore Sunday Tech & AI Meetup (In-Person)",
    topic: "Production Python, FastAPI & Local AI Systems Architecture",
    description:
      "In-person every-Sunday builder meetup in Indore. Hands-on whiteboard architecture discussions, live code reviews, and founder/developer networking.",
    speakerName: "Soham Sharma",
    speakerRole: "Founder & AI Architect, Botmartz",
    scheduleTiming: "Every Sunday • 4:00 PM – 6:00 PM IST",
    duration: "2 Hours In-Person",
    venueOrPlatform: "Botmartz Tech Hub, Vijay Nagar, Indore (MP)",
    joinLink: "",
    seatLimit: 12,
    price: 299,
    status: "OPEN",
    createdAt: 1760000002000,
    updatedAt: 1760000002000,
  },
];

export const INITIAL_EXPERT_EVENTS: ManagedSession[] = [
  {
    id: "ee-online-01",
    programType: "expert_event",
    mode: "ONLINE",
    title: "Enterprise Multi-Agent & LLMOps Masterclass (Online)",
    topic: "Scaling LangGraph Agents, Guardrails & Latency SLAs in Production",
    description:
      "Deep-dive technical event led by industry AI architects covering real production failure modes, observability, and cost-efficient LLM routing.",
    speakerName: "Dr. Promit Ray & Guest Principal AI Architect",
    speakerRole: "Industry AI Systems Expert",
    scheduleTiming: "Upcoming Saturday • 6:00 PM – 8:00 PM IST",
    duration: "2 Hours Live + Q&A",
    venueOrPlatform: "Live Online (Joining link sent via email before event)",
    joinLink: "",
    seatLimit: 20,
    price: 499,
    status: "OPEN",
    createdAt: 1760000003000,
    updatedAt: 1760000003000,
  },
  {
    id: "ee-offline-01",
    programType: "expert_event",
    mode: "OFFLINE",
    title: "Indore Industry Expert Summit: GenAI & Cloud Systems (Offline)",
    topic: "Hybrid Vector Search, Distributed Systems & Career Breakdown",
    description:
      "Exclusive small-cohort offline event with senior industry engineers in Indore. Live system design teardown, direct Q&A, and career portfolio feedback.",
    speakerName: "Industry Engineering Panel & Soham Sharma",
    speakerRole: "Senior AI & Cloud Architects",
    scheduleTiming: "Upcoming Sunday • 5:00 PM – 7:30 PM IST",
    duration: "2.5 Hours In-Person",
    venueOrPlatform: "Botmartz Innovation Hub, Indore, Madhya Pradesh",
    joinLink: "",
    seatLimit: 18,
    price: 699,
    status: "OPEN",
    createdAt: 1760000004000,
    updatedAt: 1760000004000,
  },
];
