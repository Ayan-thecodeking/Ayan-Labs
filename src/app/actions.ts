"use server";

import { addToWaitlist } from "@/lib/supabase/client";

export async function joinMissionAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const interest = formData.get("interest") as string;

  if (!name || !email) {
    return { error: "Name and email are required" };
  }

  const { error } = await addToWaitlist(email, name, interest, "Join Journey");

  if (error) {
    console.error("Error joining mission:", error);
    return { error: error.message };
  }

  return { success: true };
}
