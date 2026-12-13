// Supabase Edge Function: Razorpay Webhook Handler
// Verifies HMAC-SHA256 signature using RAZORPAY_WEBHOOK_SECRET from server env.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

async function verifySignature(body: string, signature: string, secret: string): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  const expected = Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return expected === signature;
}

serve(async (req) => {
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const secret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET") ?? "";
  const rawBody = await req.text();

  if (!secret || !(await verifySignature(rawBody, signature, secret))) {
    return new Response(JSON.stringify({ error: "Invalid webhook signature" }), { status: 401 });
  }

  const event = JSON.parse(rawBody);
  const subEntity = event?.payload?.subscription?.entity;
  const razorpaySubId = subEntity?.id;

  if (!razorpaySubId) {
    return new Response(JSON.stringify({ ok: true, ignored: true }), { status: 200 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );

  const statusMap: Record<string, string> = {
    "subscription.activated": "active",
    "subscription.charged": "active",
    "subscription.pending": "past_due",
    "subscription.halted": "expired",
    "subscription.cancelled": "cancelled",
  };

  const nextStatus = statusMap[event.event];
  if (nextStatus) {
    await supabase
      .from("subscriptions")
      .update({ status: nextStatus, updated_at: new Date().toISOString() })
      .eq("razorpay_subscription_id", razorpaySubId);
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
});
