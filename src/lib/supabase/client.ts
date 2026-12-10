"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "@/lib/env";

export function createBrowserSupabase() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}
