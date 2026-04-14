import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { product_id } = await req.json();
    if (!product_id) {
      return new Response(JSON.stringify({ error: "product_id required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: product } = await supabase.from("products").select("*").eq("id", product_id).single();
    if (!product) {
      return new Response(JSON.stringify({ error: "Product not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: reviews } = await supabase.from("reviews").select("*").eq("product_id", product_id);
    const reviewTexts = (reviews || []).map((r: any) => `${r.author} (${r.rating}/5, ${r.source_type}): ${r.content}`).join("\n");

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    let summaryData: any;

    if (LOVABLE_API_KEY) {
      const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are a product analysis AI. Analyze the product and reviews, then call the generate_summary function with your analysis.`,
            },
            {
              role: "user",
              content: `Product: ${product.title} by ${product.brand}\nPrice: $${product.current_price}\nDescription: ${product.description}\nSpecs: ${JSON.stringify(product.specs)}\nRating: ${product.rating}/5 (${product.review_count} reviews)\n\nReviews:\n${reviewTexts}`,
            },
          ],
          tools: [{
            type: "function",
            function: {
              name: "generate_summary",
              description: "Generate a structured product summary",
              parameters: {
                type: "object",
                properties: {
                  short_summary: { type: "string", description: "2-3 sentence product summary" },
                  pros: { type: "array", items: { type: "string" }, description: "3-5 pros" },
                  cons: { type: "array", items: { type: "string" }, description: "3-5 cons" },
                  best_for: { type: "array", items: { type: "string" }, description: "3-4 ideal user types" },
                  not_ideal_for: { type: "array", items: { type: "string" }, description: "2-3 non-ideal user types" },
                  concerns: { type: "array", items: { type: "string" }, description: "1-3 notable concerns" },
                  confidence_score: { type: "number", description: "0-1 confidence based on review quality/quantity" },
                },
                required: ["short_summary", "pros", "cons", "best_for", "not_ideal_for", "concerns", "confidence_score"],
              },
            },
          }],
          tool_choice: { type: "function", function: { name: "generate_summary" } },
        }),
      });

      if (aiResp.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited" }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiResp.status === 402) {
        return new Response(JSON.stringify({ error: "Credits exhausted" }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const aiData = await aiResp.json();
      const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
      if (toolCall) {
        summaryData = JSON.parse(toolCall.function.arguments);
      }
    }

    if (!summaryData) {
      // Fallback mock
      summaryData = {
        short_summary: `${product.title} is a popular ${product.category?.toLowerCase() || "product"} from ${product.brand} with a ${product.rating}/5 rating from ${product.review_count} reviews.`,
        pros: ["Good build quality", "Positive user reviews", "Competitive pricing"],
        cons: ["Limited availability in some regions", "Could have more features"],
        best_for: ["General consumers", "Those seeking reliable options"],
        not_ideal_for: ["Professional/enterprise users", "Budget shoppers"],
        concerns: ["Check warranty terms before purchasing"],
        confidence_score: 0.7,
      };
    }

    // Upsert summary
    const { data: existing } = await supabase.from("ai_summaries").select("id").eq("product_id", product_id).limit(1).single();

    if (existing) {
      await supabase.from("ai_summaries").update({
        ...summaryData,
        raw_context: { reviews_count: reviews?.length || 0, generated_at: new Date().toISOString() },
      }).eq("id", existing.id);
    } else {
      await supabase.from("ai_summaries").insert({
        product_id,
        ...summaryData,
        raw_context: { reviews_count: reviews?.length || 0, generated_at: new Date().toISOString() },
      });
    }

    return new Response(JSON.stringify({ success: true, summary: summaryData }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("summary error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
