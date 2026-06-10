-- =============================================
-- AYAN, DEPLOYED V3 — Supabase Schema
-- Run this in your Supabase SQL Editor
-- =============================================

-- Waitlist users
create table if not exists waitlist_users (
  id            uuid default gen_random_uuid() primary key,
  email         text not null,
  name          text,
  interest      text,
  source_project text,
  joined_at     timestamptz default now(),
  unique(email, source_project)
);

-- Mission / community members
create table if not exists mission_members (
  id        uuid default gen_random_uuid() primary key,
  name      text not null,
  email     text not null unique,
  role      text default 'follower', -- follower | contributor | designer | developer | marketer | tester
  project_id text,
  joined_at timestamptz default now()
);

-- Idea vault submissions
create table if not exists idea_submissions (
  id               uuid default gen_random_uuid() primary key,
  idea_title       text not null,
  idea_description text not null,
  solution         text,
  category         text,
  submitted_by     text default 'Anonymous',
  email            text,
  phone            text,
  votes            int default 0,
  status           text default 'interesting',
  submitted_at     timestamptz default now()
);

-- Poll votes
create table if not exists poll_votes (
  id              uuid default gen_random_uuid() primary key,
  poll_id         text not null,
  selected_option text not null,
  voter_fingerprint text,
  voted_at        timestamptz default now()
);

-- Ask Ayan submissions
create table if not exists ask_submissions (
  id         uuid default gen_random_uuid() primary key,
  category   text not null,
  question   text not null,
  author     text default 'Anonymous',
  email      text,
  answered   boolean default false,
  answer     text,
  votes      int default 0,
  created_at timestamptz default now()
);

-- Feedback / feature requests
create table if not exists feedback_items (
  id          uuid default gen_random_uuid() primary key,
  project_id  text not null,
  type        text not null, -- feature | bug | feedback
  title       text not null,
  description text,
  author      text default 'Anonymous',
  votes       int default 0,
  status      text default 'under-review',
  created_at  timestamptz default now()
);

-- Enable Row Level Security
alter table waitlist_users    enable row level security;
alter table mission_members   enable row level security;
alter table idea_submissions  enable row level security;
alter table poll_votes        enable row level security;
alter table ask_submissions   enable row level security;
alter table feedback_items    enable row level security;

-- Public insert policies (anyone can submit)
create policy "Public insert waitlist"   on waitlist_users   for insert with check (true);
create policy "Public insert members"    on mission_members  for insert with check (true);
create policy "Public insert ideas"      on idea_submissions for insert with check (true);
create policy "Public insert votes"      on poll_votes       for insert with check (true);
create policy "Public insert ask"        on ask_submissions  for insert with check (true);
create policy "Public insert feedback"   on feedback_items   for insert with check (true);

-- Public read for ideas, votes, ask
create policy "Public read ideas"    on idea_submissions for select using (true);
create policy "Public read feedback" on feedback_items   for select using (true);
create policy "Public read ask"      on ask_submissions  for select using (true);

-- =============================================
-- Views for admin dashboard
-- =============================================

create or replace view admin_overview as
select
  (select count(*) from waitlist_users)   as total_waitlist,
  (select count(*) from mission_members)  as total_members,
  (select count(*) from idea_submissions) as total_ideas,
  (select count(*) from poll_votes)       as total_votes,
  (select count(*) from ask_submissions)  as total_questions,
  (select count(*) from feedback_items)   as total_feedback;

-- =============================================
-- Builder Hub Table
-- =============================================

create table if not exists public.builder_submissions (
  id               uuid default gen_random_uuid() primary key,
  full_name        text not null,
  role             text not null,
  project_name     text not null,
  tagline          text not null,
  description      text not null,
  stage            text not null,
  website_url      text,
  github_url       text,
  demo_url         text,
  looking_for      text[] default '{}',
  email            text,
  linkedin         text,
  twitter          text,
  instagram        text,
  discord          text,
  is_public        boolean default false,
  is_featured      boolean default false,
  created_at       timestamptz default now()
);

alter table public.builder_submissions enable row level security;

create policy "Public insert builder_submissions" on public.builder_submissions for insert with check (true);
create policy "Public read builder_submissions"   on public.builder_submissions for select using (is_public = true);


-- =============================================
-- Projects Table
-- =============================================

create table if not exists public.projects (
  id text primary key,
  name text not null,
  tagline text not null,
  description text not null,
  stage text not null,
  progress integer default 0,
  users integer default 0,
  revenue numeric default 0,
  mrr numeric default 0,
  waitlist integer default 0,
  "buildDays" integer default 0,
  status text not null,
  "currentGoal" text,
  "nextMilestone" text,
  "lastUpdated" text,
  tags text[] default '{}',
  "startDate" text,
  url text,
  color text,
  featured boolean default false,
  vision text,
  problem text,
  lessons text[] default '{}',
  timeline jsonb default '[]',
  roadmap jsonb default '[]',
  screenshots text[] default '{}',
  metrics jsonb default '[]'
);

alter table public.projects enable row level security;

create policy "Public read projects" 
on public.projects 
for select 
using (true);

-- =============================================
-- RPC Functions
-- =============================================

create or replace function join_mission_waitlist(p_email text, p_project_id text)
returns void
language plpgsql
security definer
as $$
begin
  -- 1. Insert user into waitlist_users (will fail if already on waitlist for this project due to unique constraint)
  insert into public.waitlist_users (email, source_project)
  values (p_email, p_project_id);

  -- 2. Increment project waitlist counter
  update public.projects
  set waitlist = waitlist + 1
  where id = p_project_id;
end;
$$;

-- Seed projects
insert into public.projects (
  id, name, tagline, description, stage, progress, users, revenue, mrr, waitlist, "buildDays", status, "currentGoal", "nextMilestone", "lastUpdated", tags, "startDate", color, featured, vision, problem, timeline, roadmap, metrics
) values
(
  'auralab-ai',
  'AuraLab AI',
  'AI-powered personal growth & transformation platform',
  'Helps users improve confidence, appearance, communication, habits, and overall self-development through intelligent recommendations, progress tracking, and personalized AI guidance.',
  'building',
  40, 0, 0, 0, 11, 64,
  'Ongoing Project',
  'First 100 Beta Users',
  'Launch MVP',
  '2 hours ago',
  ARRAY['AI', 'Personal Growth', 'SaaS'],
  '2026-06-01',
  '#7C3AED',
  true,
  'Everyone deserves a personalized path to self-improvement. AuraLab AI makes intelligent guidance accessible to all.',
  'Personal growth is scattered, expensive, and generic. People need intelligent, personalized systems that adapt to them.',
  '[{"date": "2024-06-01", "day": 1, "type": "log", "title": "Idea Conceived", "description": "Started with the vision of AI-driven personal transformation"}, {"date": "2024-06-10", "day": 10, "type": "milestone", "title": "Validation Started", "description": "Talking to potential users on Twitter & LinkedIn"}, {"date": "2024-07-01", "day": 31, "type": "log", "title": "MVP Building", "description": "Started coding the core AI recommendation engine"}]'::jsonb,
  '[{"id": "r1", "title": "Launch MVP", "status": "in-progress", "quarter": "Q3 2024", "description": "Get first 10 beta users"}, {"id": "r2", "title": "100 Users", "status": "planned", "quarter": "Q4 2024", "description": "Reach 100 active users"}]'::jsonb,
  '[{"label": "Users", "value": "0"}, {"label": "MRR", "value": "₹0"}, {"label": "Waitlist", "value": "27"}]'::jsonb
),
(
  'ai-debug-agent',
  'AI Debug Agent',
  'Intelligent debugging assistant for developers',
  'Detects coding errors automatically, explains root causes clearly, and suggests optimized fixes across multiple programming languages using AI reasoning.',
  'launched',
  100, 0, 0, 0, 11, 18,
  'Live',
  'Beta launch for developers',
  'Support 5 languages',
  '1 day ago',
  ARRAY['AI', 'Developer Tools', 'Debugging'],
  '2026-04-01',
  '#10B981',
  false,
  'Every developer deserves an AI partner that understands bugs as deeply as a senior engineer.',
  'Debugging is the most time-consuming part of development. Developers lose hours on issues that could be solved in minutes.',
  '[{"date": "2024-08-01", "day": 1, "type": "log", "title": "Project Scoped", "description": "Defined core debugging features and AI approach"}]'::jsonb,
  '[{"id": "r3", "title": "Multi-language Support", "status": "planned", "quarter": "Q4 2024", "description": "Python, JS, TypeScript, Go, Rust"}, {"id": "r4", "title": "IDE Extension", "status": "planned", "quarter": "Q1 2025", "description": "VS Code plugin launch"}]'::jsonb,
  '[{"label": "Users", "value": "0"}, {"label": "MRR", "value": "₹0"}, {"label": "Waitlist", "value": "0"}]'::jsonb
),
(
  'plancraft-ai',
  'PlanCraft AI',
  'Transform goals into actionable roadmaps',
  'AI-powered planning and execution system that decomposes goals into tasks, generates execution plans, tracks milestones, and optimizes productivity through personalized action strategies.',
  'launched',
  100, 0, 0, 0, 11, 8,
  'Live',
  'Validate market need',
  'Build landing page',
  '3 days ago',
  ARRAY['AI', 'Productivity', 'Planning'],
  '2026-05-01',
  '#F59E0B',
  false,
  'Anyone should be able to set a goal and have an intelligent system help them achieve it.',
  'People have goals but no system to execute them. Planning is hard, execution is harder.',
  '[{"date": "2024-09-01", "day": 1, "type": "log", "title": "Idea Added to Vault", "description": "Strong demand signal from community surveys"}]'::jsonb,
  '[{"id": "r5", "title": "Build MVP", "status": "planned", "quarter": "Q4 2024", "description": "Goal decomposition + task generation core feature"}]'::jsonb,
  '[{"label": "Users", "value": "0"}, {"label": "MRR", "value": "₹0"}, {"label": "Waitlist", "value": "0"}]'::jsonb
),
(
  'freelance-os',
  'FreelanceOS',
  'Operating system for freelancers',
  'All-in-one dashboard for freelancers to manage clients, projects, invoices, and income tracking.',
  'idea',
  5, 0, 0, 0, 11, 3,
  'Research phase',
  'Define core features',
  'User interviews',
  '5 days ago',
  ARRAY['Freelance', 'Productivity', 'SaaS'],
  '2024-09-15',
  '#EF4444',
  false,
  'Freelancers deserve the same tools enterprise teams have.',
  'Freelancers juggle 5+ tools. There''s no single source of truth.',
  '[]'::jsonb,
  '[]'::jsonb,
  '[{"label": "Users", "value": "0"}, {"label": "MRR", "value": "₹0"}, {"label": "Waitlist", "value": "0"}]'::jsonb
)
on conflict (id) do update set
  name = excluded.name,
  stage = excluded.stage,
  progress = excluded.progress,
  status = excluded.status;

-- =============================================
-- Build Logs Table
-- =============================================

create table if not exists public.build_logs (
  id uuid default gen_random_uuid() primary key,
  project_id text not null references public.projects(id),
  day integer not null,
  date text not null,
  title text not null,
  content text not null,
  tags text[] default '{}',
  metrics jsonb default '[]',
  created_at timestamptz default now()
);

alter table public.build_logs enable row level security;

create policy "Public read build_logs" 
on public.build_logs 
for select 
using (true);

-- =============================================
-- Seed Data: Build Logs
-- =============================================
insert into public.build_logs (project_id, day, date, title, content, tags, metrics) values
(
  'auralab-ai', 1, '2026-06-01', 'Created landing page',
  'Built a simple landing page to validate interest. Used Next.js and Tailwind. Added a waitlist form. Shared on Twitter and LinkedIn.',
  ARRAY['design', 'marketing'],
  '[{"label": "Visitors", "value": "23"}]'::jsonb
),
(
  'auralab-ai', 4, '2026-06-04', 'Collected 27 emails',
  '27 people signed up from the Twitter post. DMs open, people are interested. Starting user interviews this week.',
  ARRAY['validation', 'growth'],
  '[{"label": "Waitlist", "value": "27"}, {"label": "DMs", "value": "8"}]'::jsonb
),
(
  'auralab-ai', 7, '2026-06-07', 'Built core AI recommendation engine',
  'Integrated OpenAI API. Built the personal growth analyzer using GPT-4o. Takes user profile + goals and returns personalized recommendations. Still rough but functional.',
  ARRAY['dev', 'ai'],
  '[{"label": "API calls", "value": "142"}]'::jsonb
),
(
  'ai-debug-agent', 3, '2026-04-04', 'Error detection working for Python',
  'Built the first version of the AI error detector for Python. It catches syntax errors, logic bugs, and suggests fixes. Testing on real-world codebases next.',
  ARRAY['dev', 'ai', 'python'],
  '[{"label": "Test cases", "value": "47"}, {"label": "Accuracy", "value": "89%"}]'::jsonb
);

-- =============================================
-- Seed Data: Feedback Items
-- =============================================
insert into public.feedback_items (project_id, type, title, description, votes, status, author, created_at) values
(
  'auralab-ai', 'feature', 'LinkedIn integration',
  'Auto-fetch LinkedIn data instead of manual input',
  14, 'accepted', 'Priya K.', '2026-06-20'::timestamptz
),
(
  'auralab-ai', 'feedback', 'Onboarding is confusing',
  'Didn''t know what to do after signing up',
  7, 'planned', 'Anonymous', '2026-06-22'::timestamptz
),
(
  'ai-debug-agent', 'feature', 'VS Code extension',
  'Direct IDE integration would be a game changer',
  31, 'planned', 'Karan S.', '2026-04-05'::timestamptz
),
(
  'plancraft-ai', 'feature', 'Calendar sync',
  'Sync generated tasks directly to Google Calendar',
  19, 'under-review', 'Anonymous', '2026-05-05'::timestamptz
);

