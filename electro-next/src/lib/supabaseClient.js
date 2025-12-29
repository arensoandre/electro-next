import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a client only if keys are present to avoid runtime crashes
// If keys are missing, we export a proxy that logs warnings or does nothing
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey)
  : {
      from: () => ({
        select: () => ({
          eq: () => ({
            single: async () => ({ data: null, error: { message: "Supabase not configured" } }),
            order: () => ({ limit: async () => ({ data: [], error: { message: "Supabase not configured" } }) })
          }),
          insert: async () => ({ data: null, error: { message: "Supabase not configured" } })
        }),
        insert: async () => ({ data: null, error: { message: "Supabase not configured" } })
      })
    };
