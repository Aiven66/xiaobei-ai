import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export const supabaseAdmin = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export const TABLES = {
  users: "xb_users",
  sessions: "xb_sessions",
  progress: "xb_progress",
  config: "xb_config",
  news: "xb_news",
  newsMeta: "xb_news_meta",
  emailCodes: "xb_email_codes",
  favorites: "xb_favorites",
} as const;
