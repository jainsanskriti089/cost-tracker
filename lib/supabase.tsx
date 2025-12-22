// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, // or SERVICE_ROLE_KEY for server-side routes
  {
    auth: {
        persistSession: false,
    },
  }
);