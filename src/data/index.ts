import type {
  Project, BuildLog, FailedExperiment, RoadmapItem,
  Experiment, StudioStats, IdeaSubmission, FeedbackItem,
  Decision, ChangelogEntry, AskAyanItem, ThinkingItem,
} from "@/types";

export const studioStats: StudioStats = {
  currentFocus: "AuraLab AI",
  currentGoal: "First 100 Users",
  daysBuilding: 64,
  projectsActive: 4,
  totalRevenue: 0,
  mrr: 0,
  totalUsers: 0,
  totalVisitors: 0,
  waitlistSize: 27,
  projectsShipped: 0,
  launches: 0,
  failures: 1,
  contributors: 0,
};

export const projects: Project[] = [
  {
    id: "auralab-ai",
    name: "AuraLab AI",
    tagline: "AI-powered personal growth & transformation platform",
    description:
      "Helps users improve confidence, appearance, communication, habits, and overall self-development through intelligent recommendations, progress tracking, and personalized AI guidance.",
    stage: "building",
    progress: 40,
    users: 0,
    revenue: 0,
    mrr: 0,
    waitlist: 27,
    buildDays: 64,
    status: "Ongoing Project",
    currentGoal: "First 100 Beta Users",
    nextMilestone: "Launch MVP",
    lastUpdated: "2 hours ago",
    tags: ["AI", "Personal Growth", "SaaS"],
    startDate: "2024-06-01",
    color: "#7C3AED",
    featured: true,
    vision:
      "Everyone deserves a personalized path to self-improvement. AuraLab AI makes intelligent guidance accessible to all.",
    problem:
      "Personal growth is scattered, expensive, and generic. People need intelligent, personalized systems that adapt to them.",
    lessons: [],
    timeline: [
      { date: "2024-06-01", day: 1, title: "Idea Conceived", description: "Started with the vision of AI-driven personal transformation", type: "log" },
      { date: "2024-06-10", day: 10, title: "Validation Started", description: "Talking to potential users on Twitter & LinkedIn", type: "milestone" },
      { date: "2024-07-01", day: 31, title: "MVP Building", description: "Started coding the core AI recommendation engine", type: "log" },
    ],
    roadmap: [
      { id: "r1", quarter: "Q3 2024", title: "Launch MVP", description: "Get first 10 beta users", status: "in-progress" },
      { id: "r2", quarter: "Q4 2024", title: "100 Users", description: "Reach 100 active users", status: "planned" },
    ],
    screenshots: [],
    metrics: [
      { label: "Users", value: "0" },
      { label: "MRR", value: "₹0" },
      { label: "Waitlist", value: "27" },
    ],
  },
  {
    id: "ai-debug-agent",
    name: "AI Debug Agent",
    tagline: "Intelligent debugging assistant for developers",
    description:
      "Detects coding errors automatically, explains root causes clearly, and suggests optimized fixes across multiple programming languages using AI reasoning.",
    stage: "launched",
    progress: 100,
    users: 0,
    revenue: 0,
    mrr: 0,
    waitlist: 0,
    buildDays: 18,
    status: "Live",
    currentGoal: "Beta launch for developers",
    nextMilestone: "Support 5 languages",
    lastUpdated: "1 day ago",
    tags: ["AI", "Developer Tools", "Debugging"],
    startDate: "2024-08-01",
    color: "#10B981",
    featured: false,
    vision:
      "Every developer deserves an AI partner that understands bugs as deeply as a senior engineer.",
    problem:
      "Debugging is the most time-consuming part of development. Developers lose hours on issues that could be solved in minutes.",
    lessons: [],
    timeline: [
      { date: "2024-08-01", day: 1, title: "Project Scoped", description: "Defined core debugging features and AI approach", type: "log" },
    ],
    roadmap: [
      { id: "r3", quarter: "Q4 2024", title: "Multi-language Support", description: "Python, JS, TypeScript, Go, Rust", status: "planned" },
      { id: "r4", quarter: "Q1 2025", title: "IDE Extension", description: "VS Code plugin launch", status: "planned" },
    ],
    screenshots: [],
    metrics: [
      { label: "Users", value: "0" },
      { label: "MRR", value: "₹0" },
      { label: "Waitlist", value: "0" },
    ],
  },
  {
    id: "plancraft-ai",
    name: "PlanCraft AI",
    tagline: "Transform goals into actionable roadmaps",
    description:
      "AI-powered planning and execution system that decomposes goals into tasks, generates execution plans, tracks milestones, and optimizes productivity through personalized action strategies.",
    stage: "launched",
    progress: 100,
    users: 0,
    revenue: 0,
    mrr: 0,
    waitlist: 0,
    buildDays: 8,
    status: "Live",
    currentGoal: "Validate market need",
    nextMilestone: "Build landing page",
    lastUpdated: "3 days ago",
    tags: ["AI", "Productivity", "Planning"],
    startDate: "2024-09-01",
    color: "#F59E0B",
    featured: false,
    vision: "Anyone should be able to set a goal and have an intelligent system help them achieve it.",
    problem: "People have goals but no system to execute them. Planning is hard, execution is harder.",
    lessons: [],
    timeline: [
      { date: "2024-09-01", day: 1, title: "Idea Added to Vault", description: "Strong demand signal from community surveys", type: "log" },
    ],
    roadmap: [
      { id: "r5", quarter: "Q4 2024", title: "Build MVP", description: "Goal decomposition + task generation core feature", status: "planned" },
    ],
    screenshots: [],
    metrics: [
      { label: "Users", value: "0" },
      { label: "MRR", value: "₹0" },
      { label: "Waitlist", value: "0" },
    ],
  },
  {
    id: "freelance-os",
    name: "FreelanceOS",
    tagline: "Operating system for freelancers",
    description:
      "All-in-one dashboard for freelancers to manage clients, projects, invoices, and income tracking.",
    stage: "idea",
    progress: 5,
    users: 0,
    revenue: 0,
    mrr: 0,
    waitlist: 0,
    buildDays: 3,
    status: "Research phase",
    currentGoal: "Define core features",
    nextMilestone: "User interviews",
    lastUpdated: "5 days ago",
    tags: ["Freelance", "Productivity", "SaaS"],
    startDate: "2024-09-15",
    color: "#EF4444",
    featured: false,
    vision: "Freelancers deserve the same tools enterprise teams have.",
    problem: "Freelancers juggle 5+ tools. There's no single source of truth.",
    lessons: [],
    timeline: [],
    roadmap: [],
    screenshots: [],
    metrics: [
      { label: "Users", value: "0" },
      { label: "MRR", value: "₹0" },
      { label: "Waitlist", value: "0" },
    ],
  },
];

// buildLogs have been migrated to Supabase.
export const buildLogs: BuildLog[] = [];


export const failedExperiments: FailedExperiment[] = [
  {
    id: "fail-1",
    name: "LinkTree Clone",
    description: "A premium link-in-bio tool with analytics",
    builtDate: "2024-03-01",
    failedDate: "2024-04-01",
    whatIBuilt: "A fully functional link-in-bio tool with beautiful themes, custom domains, and click analytics.",
    whyItFailed: "Market is too saturated. LinkTree, Bio.link and dozens of others dominate. No clear 10x differentiation.",
    whatILearned: "Never build in a saturated market without a 10x better reason to exist. Validate before building.",
    tags: ["SaaS", "Marketing"],
  },
];

export const roadmapItems: RoadmapItem[] = [
  { id: "rm-1", quarter: "Q3 2024", title: "Launch AuraLab AI MVP",   description: "Get first 100 users, validate core AI engine",       status: "in-progress", projectId: "auralab-ai"    },
  { id: "rm-2", quarter: "Q4 2024", title: "Launch AI Debug Agent",   description: "Multi-language support, beta launch for developers", status: "planned",     projectId: "ai-debug-agent" },
  { id: "rm-3", quarter: "Q4 2024", title: "First ₹10K MRR",         description: "Hit first significant revenue milestone",             status: "planned"                                  },
  { id: "rm-4", quarter: "Q1 2025", title: "100 Paying Users",        description: "Acquire 100 paying users across the portfolio",       status: "planned"                                  },
  { id: "rm-5", quarter: "Q1 2025", title: "Launch PlanCraft AI",     description: "Full MVP with goal decomposition engine",             status: "planned",     projectId: "plancraft-ai"   },
  { id: "rm-6", quarter: "Q2 2025", title: "₹1L MRR",                description: "Scale to ₹1,00,000 Monthly Recurring Revenue",        status: "planned"                                  },
];

export const experiments: Experiment[] = [
  { id: "exp-1", name: "GPT-4o Personal Growth Analyzer",  category: "ai",         description: "Using GPT-4o to create personalized growth plans from user profile data",     status: "running",   date: "2024-06-15" },
  { id: "exp-2", name: "Multi-Agent Debugging Pipeline",   category: "ai",         description: "Chaining specialized AI agents for error detection, explanation, and fixing",  status: "running",   date: "2024-08-01" },
  { id: "exp-3", name: "Twitter Thread → Viral Formula",   category: "marketing",  description: "Testing if a specific thread structure increases impressions by 3x",            status: "completed", result: "31% increase in impressions. Thread structure matters.", date: "2024-05-01" },
  { id: "exp-4", name: "Cold DM Outreach System",          category: "growth",     description: "Automated personalized DM system for reaching potential beta users",            status: "completed", result: "12% response rate. 3 beta signups from 25 DMs.", date: "2024-06-10" },
  { id: "exp-5", name: "n8n Automation Pipeline",          category: "automation", description: "Automated content repurposing: Blog → Twitter → LinkedIn → Newsletter",        status: "running",   date: "2024-07-01" },
  { id: "exp-6", name: "Chain-of-Thought Prompt Engineering", category: "prompt",  description: "Testing CoT vs. standard prompts for AI debugging accuracy",                  status: "completed", result: "CoT prompts improved debugging accuracy by ~40%.", date: "2024-05-20" },
];

export const deploymentTimeline: { day: number; date: string; title: string; description: string; type: "start" | "milestone" | "failure" | "revenue" | "launch" }[] = [
  { day: 1,  date: "2024-06-01", title: "Started Building Publicly",   description: "Committed to documenting everything in public",          type: "start"     },
  { day: 4,  date: "2024-06-04", title: "First Waitlist Signup",        description: "First stranger found the page and signed up",            type: "milestone" },
  { day: 7,  date: "2024-06-07", title: "AI Engine Working",            description: "Core AuraLab AI recommendation engine functional",       type: "milestone" },
  { day: 14, date: "2024-06-14", title: "First Beta User Session",      description: "Someone actually used the product for 12 minutes",       type: "milestone" },
  { day: 31, date: "2024-07-01", title: "LinkTree Failure Documented",  description: "Shutdown the clone. Wrote a public post-mortem.",        type: "failure"   },
  { day: 46, date: "2024-07-16", title: "AI Debug Agent Conceived",     description: "Identified the developer tools gap after own debugging", type: "milestone" },
  { day: 64, date: "2024-08-03", title: "27 on Waitlist",               description: "Crossed 27 email signups across all projects",           type: "milestone" },
];

export const ideaVault: IdeaSubmission[] = [
  { id: "idea-1", title: "AI Study Buddy",        problem: "Students don't have personalized tutors",       solution: "AI tutor that adapts to your learning style",           category: "EdTech",      submittedBy: "Anonymous", votes: 12, status: "interesting", date: "2024-06-15" },
  { id: "idea-2", title: "Freelancer Invoice OS", problem: "Freelancers waste hours on invoicing",          solution: "One-click invoice generation with payment tracking",    category: "Productivity", submittedBy: "Rahul M.",  votes: 8,  status: "researching", date: "2024-07-01" },
  { id: "idea-3", title: "Twitter DM CRM",        problem: "No good CRM for Twitter DMs",                   solution: "Tag, track, follow up on Twitter conversations",        category: "Marketing",   submittedBy: "Anonymous", votes: 23, status: "validating",  date: "2024-07-10" },
];

// feedbackItems have been migrated to Supabase.
export const feedbackItems: FeedbackItem[] = [];


export const decisions: Decision[] = [
  { id: "dec-1", question: "Should AuraLab AI launch with a free tier first?", projectId: "auralab-ai",    optionA: "Yes — free tier first",   optionB: "No — paid from day 1",       votesA: 34, votesB: 18, status: "active", date: "2024-08-01" },
  { id: "dec-2", question: "Which project should I focus on after AuraLab?",                               optionA: "AI Debug Agent",          optionB: "PlanCraft AI",               votesA: 27, votesB: 15, status: "active", date: "2024-08-05" },
  { id: "dec-3", question: "Should AI Debug Agent support a VS Code extension?",projectId: "ai-debug-agent", optionA: "Yes — IDE first",        optionB: "Web app first",              votesA: 42, votesB: 11, status: "active", date: "2024-08-10" },
];

export const changelog: ChangelogEntry[] = [
  { version: "0.1", date: "2024-06-01", title: "Website Launched",            description: "First version of Ayan, Deployed went live. Hero, projects, build logs.",                   tags: ["launch"]             },
  { version: "0.2", date: "2024-07-01", title: "Build Logs Added",            description: "Day-by-day logging system for each project.",                                                tags: ["feature"]            },
  { version: "0.3", date: "2024-08-01", title: "Experiments Lab",             description: "Public lab for AI experiments, growth tests, and automation.",                              tags: ["feature"]            },
  { version: "0.4", date: "2024-08-15", title: "V2 — Founder OS",             description: "Full redesign. Feedback wall, idea vault, decision board, changelog.",                      tags: ["major", "redesign"]  },
  { version: "0.5", date: "2024-09-01", title: "V3 — AI Studio + Community",  description: "Brand update to AI Engineer + Full-Stack Dev. AuraLab AI, Debug Agent, PlanCraft added. Community hub, Connect section.", tags: ["major", "feature"] },
];

export const askAyan: AskAyanItem[] = [
  { id: "ask-1", category: "startup-review", question: "How do you validate an AI startup idea in 2 weeks?",               author: "Vikram D.",  date: "2024-07-15", answer: "Talk to 10 people in your target market before writing a single line of code. Build a Tally form, share it in relevant communities, and look for people who say 'I need this yesterday'.", answered: true,  votes: 31 },
  { id: "ask-2", category: "mvp",            question: "What's the leanest MVP for a SaaS product?",                       author: "Anonymous",  date: "2024-08-01", answer: "A landing page + a Google Form + a Notion doc where you manually deliver the service. No code required. Only build after you have paying customers.",                                       answered: true,  votes: 24 },
  { id: "ask-3", category: "ai-validation",  question: "How do you build multi-agent AI systems without hallucinations?",  author: "Aditya R.",  date: "2024-08-10", answered: false, votes: 17 },
  { id: "ask-4", category: "architecture",   question: "Best architecture for an agentic AI workflow in production?",      author: "Sneha P.",   date: "2024-08-20", answered: false, votes: 9  },
];

export const currentlyThinking: ThinkingItem[] = [
  { id: "t-1", text: "Should AuraLab AI focus on dating profiles or professional confidence first?",      category: "product",    date: "2024-09-10" },
  { id: "t-2", text: "Looking for a part-time AI/ML engineer who believes in building in public",         category: "team",       date: "2024-09-09" },
  { id: "t-3", text: "Testing a multi-agent orchestration approach for AI Debug Agent",                   category: "experiment", date: "2024-09-08" },
  { id: "t-4", text: "Should the community be Discord-first or WhatsApp-first?",                         category: "community",  date: "2024-09-07" },
];
