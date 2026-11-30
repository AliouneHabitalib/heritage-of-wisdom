import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const FILE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Méthode non autorisée" }, 405);
  }

  try {
    const formData = await req.formData();
    const emailValue = formData.get("email");
    const receipt = formData.get("receipt");
    const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "";

    if (!email || email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: "Adresse email invalide" }, 400);
    }

    if (!(receipt instanceof File) || receipt.size === 0) {
      return jsonResponse({ error: "Reçu requis" }, 400);
    }

    const extension = FILE_TYPES[receipt.type];
    if (!extension || receipt.size > MAX_FILE_SIZE) {
      return jsonResponse({ error: "Format ou taille de fichier invalide" }, 400);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({ email, amount: 5000, currency: "XOF", payment_status: "pending" })
      .select("id")
      .single();

    if (orderError || !order) {
      throw orderError ?? new Error("Order creation failed");
    }

    const receiptPath = `${order.id}/receipt.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("payment-receipts")
      .upload(receiptPath, receipt, { contentType: receipt.type, upsert: false });

    if (uploadError) {
      await supabase.from("orders").delete().eq("id", order.id);
      throw uploadError;
    }

    const { error: updateError } = await supabase
      .from("orders")
      .update({ receipt_path: receiptPath, updated_at: new Date().toISOString() })
      .eq("id", order.id);

    if (updateError) {
      throw updateError;
    }

    return jsonResponse({ order_id: order.id, payment_status: "pending" });
  } catch (error) {
    console.error("submit-wave-receipt error:", error);
    return jsonResponse({ error: "Le reçu n’a pas pu être enregistré" }, 500);
  }
});
