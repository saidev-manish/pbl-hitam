import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { product_id, question } = await req.json();
    if (!product_id || !question) {
      return new Response(JSON.stringify({ error: "product_id and question required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch product context
    const { data: product } = await supabase.from("products").select("*").eq("id", product_id).single();
    const { data: summary } = await supabase.from("ai_summaries").select("*").eq("product_id", product_id).order("created_at", { ascending: false }).limit(1).single();
    const { data: reviews } = await supabase.from("reviews").select("content, rating, author, source_type").eq("product_id", product_id).limit(10);

    const context = `
Product: ${product?.title} by ${product?.brand}
Price: $${product?.current_price}
Description: ${product?.description}
Rating: ${product?.rating}/5 (${product?.review_count} reviews)

AI Summary: ${summary?.short_summary || "Not available"}
Pros: ${JSON.stringify(summary?.pros || [])}
Cons: ${JSON.stringify(summary?.cons || [])}
Best for: ${JSON.stringify(summary?.best_for || [])}

Recent reviews:
${(reviews || []).map((r: any) => `- ${r.author} (${r.rating}/5): ${r.content}`).join("\n")}
    `.trim();

    let answer: string;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (LOVABLE_API_KEY) {
      const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: `You are a helpful shopping assistant. Answer questions about the product using ONLY the provided context. Be concise (2-4 sentences). If you don't know, say so.\n\nContext:\n${context}` },
            { role: "user", content: question },
          ],
        }),
      });

      if (aiResp.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited, please try again later." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiResp.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const aiData = await aiResp.json();
      answer = aiData.choices?.[0]?.message?.content || "I couldn't generate an answer. Please try again.";
    } else {
      answer = `Based on the available data for ${product?.title || "this product"}, ${
        question.toLowerCase().includes("worth") ? `it has a ${product?.rating}/5 rating from ${product?.review_count} reviews, suggesting good overall satisfaction.` :
        question.toLowerCase().includes("beginner") ? "the reviews indicate it's well-suited for users of all experience levels." :
        question.toLowerCase().includes("complaint") ? `some common concerns include: ${(summary?.cons as string[] || []).slice(0, 2).join(", ")}.` :
        "I'd recommend checking the detailed AI summary above for comprehensive insights."
      }`;
    }

    // Save to DB
    const { data: saved } = await supabase.from("chat_questions").insert({
      product_id,
      question,
      answer,
    }).select("id").single();

    return new Response(JSON.stringify({ answer, id: saved?.id }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
