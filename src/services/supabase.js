import { createClient } from "@supabase/supabase-js";
const supabaseUrl = import.meta.env.https://dkergnflqyrhiosnglix.supabase.co;
const supabaseKey = import.meta.env.sb_publishable_N33CKAMKfUzTRCCvGYOU6g_yOb7ic2B;

if (!supabaseUrl || !supabaseKey) {
    throw new Error(
        "Missing Supabase environment variables. Check your .env file (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)."
    );
}

export const supabase = createClient(supabaseUrl, supabaseKey);