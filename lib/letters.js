// lib/letters.js
import { supabase } from "@/lib/supabase";

// Both functions return { data, error } (supabase-js reports errors as values, it does not throw)
export async function fetchLetters() {
  return supabase.from("letters").select("*").order("created_at", { ascending: false });
}

export async function addLetter(letter) {
  return supabase.from("letters").insert(letter).select().single();
}