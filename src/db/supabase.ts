import "dotenv/config";
import { env } from "node:process";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = env.SUPABASE_URL;
const supabaseAnonKey = env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "SUPABASE_URL oder SUPABASE_ANON_KEY fehlt in der .env-Datei.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
