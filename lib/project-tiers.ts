export type ProjectRunStatus = "IN_PROGRESS" | "WAITING_FOR_APPROVAL" | "APPROVED";

export interface TierConfig {
  tier: string;
  days: number;
  baseCoins: number;
}

export const NO_DEPLOYED_LINK_PENALTY = 30;
export const LATE_SUBMISSION_PENALTY = 80;

export const TIER_CONFIG_MAP: Record<string, TierConfig> = {
  "Baby Step": { tier: "Baby Step", days: 2, baseCoins: 200 },
  Easy: { tier: "Easy", days: 4, baseCoins: 300 },
  Intermediate: { tier: "Intermediate", days: 8, baseCoins: 500 },
  Hard: { tier: "Hard", days: 12, baseCoins: 800 },
  Insane: { tier: "Insane", days: 15, baseCoins: 1200 },
  "Go To Hell": { tier: "Go To Hell", days: 18, baseCoins: 1500 },
  "Expert Tier": { tier: "Go To Hell", days: 18, baseCoins: 1500 },
};

export function getTierConfig(difficulty?: string): TierConfig {
  const key = (difficulty || "Intermediate").trim();
  return TIER_CONFIG_MAP[key] || TIER_CONFIG_MAP["Intermediate"];
}

export function calculateAwardedCoins(baseCoins: number, onTime: boolean, isDeployed: boolean): number {
  let coins = Number(baseCoins || 200);
  if (!onTime) coins -= LATE_SUBMISSION_PENALTY;
  if (!isDeployed) coins -= NO_DEPLOYED_LINK_PENALTY;
  return Math.max(0, coins);
}

export interface ProjectSubmissionRecord {
  id: string;
  userName: string;
  userEmail: string;
  projectId: string;
  projectTitle: string;
  domain: string;
  difficulty: string;
  selectedCategory: string;
  timeLimitDays: number;
  baseCoins: number;
  startedAt: number;
  deadlineAt: number;
  submittedAt?: number;
  approvedAt?: number;
  githubUrl?: string;
  deployedUrl?: string;
  onTime: boolean;
  isDeployed: boolean;
  coinsAwarded: number;
  status: ProjectRunStatus;
  certificateId?: string;
}
