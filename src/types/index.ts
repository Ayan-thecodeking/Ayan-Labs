export type ProjectStage =
  | "idea"
  | "validation"
  | "building"
  | "launched"
  | "paused"
  | "archived";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stage: ProjectStage;
  progress: number;
  users: number;
  revenue: number;
  mrr: number;
  waitlist: number;
  buildDays: number;
  status: string;
  currentGoal: string;
  nextMilestone: string;
  lastUpdated: string;
  tags: string[];
  startDate: string;
  url?: string;
  color: string;
  vision: string;
  problem: string;
  lessons: string[];
  timeline: TimelineEntry[];
  roadmap: RoadmapItem[];
  screenshots: string[];
  metrics: Metric[];
}

export interface BuildLog {
  id: string;
  projectId: string;
  day: number;
  date: string;
  title: string;
  content: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
}

export interface FailedExperiment {
  id: string;
  name: string;
  description: string;
  builtDate: string;
  failedDate: string;
  whatIBuilt: string;
  whyItFailed: string;
  whatILearned: string;
  tags: string[];
}

export interface RoadmapItem {
  id: string;
  quarter: string;
  title: string;
  description: string;
  status: "completed" | "in-progress" | "planned";
  projectId?: string;
}

export interface Experiment {
  id: string;
  name: string;
  category: "ai" | "marketing" | "growth" | "automation" | "prompt" | "tool";
  description: string;
  status: "running" | "completed" | "failed";
  result?: string;
  date: string;
}

export interface TimelineEntry {
  date: string;
  day: number;
  title: string;
  description: string;
  type?: "milestone" | "log" | "failure" | "revenue";
}

export interface Metric {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
}

export interface StudioStats {
  currentFocus: string;
  currentGoal: string;
  daysBuilding: number;
  projectsActive: number;
  totalRevenue: number;
  mrr: number;
  totalUsers: number;
  totalVisitors: number;
  waitlistSize: number;
  projectsShipped: number;
  launches: number;
  failures: number;
  contributors: number;
}

export interface IdeaSubmission {
  id: string;
  title: string;
  problem: string;
  solution: string;
  category: string;
  submittedBy: string;
  votes: number;
  status: "interesting" | "researching" | "validating" | "building" | "rejected";
  date: string;
}

export interface FeedbackItem {
  id: string;
  projectId: string;
  type: "feature" | "bug" | "feedback";
  title: string;
  description: string;
  votes: number;
  status: "under-review" | "accepted" | "planned" | "completed" | "rejected";
  author: string;
  date: string;
}

export interface Decision {
  id: string;
  question: string;
  projectId?: string;
  optionA: string;
  optionB: string;
  votesA: number;
  votesB: number;
  status: "active" | "closed";
  date: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
}

export interface AskAyanItem {
  id: string;
  category: "startup-review" | "mvp" | "architecture" | "frontend" | "product" | "ai-validation";
  question: string;
  author: string;
  date: string;
  answer?: string;
  answered: boolean;
  votes: number;
}

export interface ThinkingItem {
  id: string;
  text: string;
  category: string;
  date: string;
}

// V3 additions
export interface SocialLink {
  platform: string;
  url?: string;
  featured?: boolean;
  handle: string;
  icon: string;
}
