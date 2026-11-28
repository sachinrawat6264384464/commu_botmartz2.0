export interface CourseModule {
  title: string;
  duration?: string;
  topics: string[];
}

export interface CourseSection {
  id?: string;
  title: string;
  duration?: string;
  description?: string;
  topics?: string[];
  items?: string[];
  lectures?: string[];
  deliverableRepo?: string;
  codeArtifact?: { filename?: string; code?: string };
  architectureBadge?: string;
}

export interface CourseProject {
  title: string;
  description?: string;
  outcome?: string;
  techStack?: string[];
  technologies?: string[];
  tags?: string[];
}

export interface Course {
  id: string;
  title: string;
  category?: string;
  headline?: string;
  shortDescription?: string;
  description: string;
  image?: string;
  duration: string;
  totalHours?: number | string;
  level?: string;
  format?: string;
  cohort?: string;
  scheduleNote?: string;
  enrollmentStatus: "enrolling" | "waitlist" | "upcoming" | "closed";
  isWaitlistOnly?: boolean;
  price?: number;
  basePrice?: number;
  totalPrice?: number;
  usdPrice?: number;
  internationalTotalPrice?: number;
  priceINR?: number;
  priceUSD?: number;
  originalPriceINR?: number;
  originalPriceUSD?: number;
  maxSeats?: number;
  displaySeats?: number | string;
  students?: number;
  seatsLeft?: number;
  badge?: string;
  featured?: boolean;
  topics: string[];
  whatYouWillLearn: string[];
  opportunities?: string[];
  requirements?: string[];
  curriculum?: CourseModule[];
  sections?: CourseSection[];
  projects?: CourseProject[];
  instructor?: string;
  instructorTitle?: string;
  instructorBio?: string;
  instructorImage?: string;
  instructorLinkedin?: string;
  nextBatchDate?: string;
  createdAt?: any;
  updatedAt?: any;
}
