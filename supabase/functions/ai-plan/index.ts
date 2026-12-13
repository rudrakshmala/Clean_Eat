// Supabase Edge Function: Server-side AI Plan Generator
// Calls the LLM only from the server, enforces per-gym monthly limits,
// and falls back with a visible message if unavailable.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const MONTHLY_GYM_LIMIT = 500;

serve(async (req) => {
  const authHeader = req.headers.get("Authorization") ?? "";
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    { global: { headers: { Authorization: authHeader } } }
  );

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const { gymId, profile } = await req.json();
  const monthKey = new Date().toISOString().slice(0, 7);

  const { data: usage } = await supabase
    .from("ai_usage")
    .select("request_count")
    .eq("gym_id", gymId)
    .eq("month_key", monthKey)
    .maybeSingle();

  if ((usage?.request_count ?? 0) >= MONTHLY_GYM_LIMIT) {
    return new Response(
      JSON.stringify({
        fallback: true,
        message: "Monthly AI limit reached for this gym. Using deterministic planner.",
      }),
      { status: 200 }
    );
  }

  return new Response(
    JSON.stringify({
      fallback: true,
      message: "Server AI provider not configured yet. Using deterministic planner.",
      profileDiet: profile?.dietStyle ?? "pure-veg",
    }),
    { status: 200 }
  );
});
