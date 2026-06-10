/**
 * Supabase client setup
 * 
 * 1. Install: npm install @supabase/supabase-js
 * 2. Create .env.local:
 *    NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
 *    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
 * 3. Run schema.sql in Supabase SQL Editor
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn("Missing Supabase environment variables. Please check your .env.local file.");
}

export const supabase = createClient(
  supabaseUrl || "",
  supabaseKey || ""
);

// ── Waitlist ─────────────────────────────────────────────────────────────────
export async function addToWaitlist(email: string, name: string, interest: string, sourceProject?: string) {
  return supabase.from("waitlist_users").insert({ email, name, interest, source_project: sourceProject });
}

// ── Ideas ─────────────────────────────────────────────────────────────────────
export async function submitIdea(data: { title: string; description: string; solution: string; category: string; email?: string }) {
  return supabase.from("idea_submissions").insert({ idea_title: data.title, idea_description: data.description, solution: data.solution, category: data.category, email: data.email });
}

// ── Poll Votes ────────────────────────────────────────────────────────────────
export async function submitVote(pollId: string, option: string, fingerprint: string) {
  return supabase.from("poll_votes").insert({ poll_id: pollId, selected_option: option, voter_fingerprint: fingerprint });
}

// ── Feedback ──────────────────────────────────────────────────────────────────
export async function submitFeedback(projectId: string, type: string, title: string, description: string) {
  return supabase.from("feedback_items").insert({ project_id: projectId, type, title, description });
}

// ── Ask Ayan ─────────────────────────────────────────────────────────────────
export async function submitQuestion(category: string, question: string, author: string) {
  return supabase.from("ask_submissions").insert({ category, question, author });
}
