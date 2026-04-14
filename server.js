import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const DEFAULT_MODEL = "qwen3:0.6b";

app.post("/api/product-chat", async (req, res) => {
  try {
    const { product, budget, link, question, model, conversationHistory = [] } = req.body;
    const selectedModel = typeof model === "string" && model.trim() ? model.trim() : DEFAULT_MODEL;

    if (!product || !product.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required"
      });
    }

    // Build conversation context
    let conversationContext = "";
    if (conversationHistory && conversationHistory.length > 0) {
      conversationContext = "Previous conversation:\n";
      for (const msg of conversationHistory) {
        const role = msg.role === "user" ? "User" : "Assistant";
        conversationContext += `${role}: ${msg.content}\n`;
      }
      conversationContext += "\n";
    }

    // Detect question type for targeted responses
    const lowerQuestion = question.toLowerCase();
    const isWaitForSaleQuestion = lowerQuestion.includes("wait") && (lowerQuestion.includes("sale") || lowerQuestion.includes("discount") || lowerQuestion.includes("price"));
    const isPriceWorthQuestion = lowerQuestion.includes("worth") && lowerQuestion.includes("price");
    const isAlternativesQuestion = lowerQuestion.includes("alternative") || lowerQuestion.includes("other option");
    const isReviewsQuestion = lowerQuestion.includes("review") || lowerQuestion.includes("what do");
    const isInitialAnalysis = question.toLowerCase().includes("tell me about");
    const isFollowUp = conversationHistory && conversationHistory.length > 1;

    let prompt;
    
    if (isPriceWorthQuestion) {
      // Specific response for "Is it worth the price?"
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

${conversationContext}

User's question: ${question}

SPECIFIC INSTRUCTIONS - Price Worth Analysis:
1. Evaluate if the price is justified based on:
   - Market comparison with similar products
   - Features and quality offered
   - Brand reputation and warranty
   - Performance benchmarks if applicable
2. Consider the user's budget if provided - is this product in the right price range?
3. Point out whether it's expensive, moderate, or good value for money
4. Compare to 2-3 direct competitors with their prices
5. Provide a clear verdict: "Worth it" or "Overpriced" with reasoning
6. Suggest when NOT to buy at this price (wait for sales, consider alternatives)
- Be direct and specific about pricing
- Use actual price comparisons if possible
- Never end mid-sentence. Complete your thoughts.
`;
    } else if (isWaitForSaleQuestion) {
      // Specific response for "Should I wait for a sale?"
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

${conversationContext}

User's question: ${question}

SPECIFIC INSTRUCTIONS - Wait for Sale Analysis:
1. Analyze historical sale patterns for this product category
2. Estimate how often this product goes on sale:
   - Major sale seasons (Black Friday, Diwali, New Year, etc.)
   - Expected discount percentage range
   - How long until next major sale
3. Provide a clear recommendation:
   - "BUY NOW if" (list specific conditions)
   - "WAIT for sale if" (list specific conditions)
4. Tell them what discount to expect and when
5. Calculate the potential savings vs waiting time
6. Consider stock availability and product lifecycle
7. Be practical and specific - not generic
- Focus on timing and strategy
- Give concrete timelines and discount expectations
- Never end mid-sentence. Complete your thoughts.
`;
    } else if (isAlternativesQuestion) {
      // Specific response for "What are alternatives?"
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

${conversationContext}

User's question: ${question}

SPECIFIC INSTRUCTIONS - Alternatives Analysis:
1. List 3-4 direct competitors/alternative products
2. For each alternative, provide:
   - Product name and brand
   - Price (compared to ${product})
   - Key unique features/advantages
   - Disadvantages compared to ${product}
   - Best use case for this alternative
3. Create a quick comparison table format if helpful
4. Recommend which alternative is best for different needs
5. Be specific about WHERE they're better/worse than ${product}
- Focus on practical differences
- Include realistic price points
- Help them understand trade-offs
- Never end mid-sentence. Complete your thoughts.
`;
    } else if (isReviewsQuestion) {
      // Specific response for "What do reviews say?"
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

${conversationContext}

User's question: ${question}

SPECIFIC INSTRUCTIONS - Review Summary Analysis:
1. Summarize common praise points from user reviews (pros people mention)
2. Summarize common complaints from reviews (cons users report)
3. Mention average rating/satisfaction level if known
4. Highlight the most important review insights:
   - Build quality and longevity
   - Customer service experience
   - Warranty and after-sales support
   - Real-world performance vs specifications
5. Point out any recurring issues or defects
6. Mention if reviews across different sites are consistent
7. Provide a summary: "Reviews are positive/negative/mixed" with reasoning
- Focus on patterns in reviews, not individual opinions
- Mention quantities: "Most users", "Some users", "A few users"
- Be balanced and fair
- Never end mid-sentence. Complete your thoughts.
`;
    } else if (isFollowUp && !isInitialAnalysis) {
      // Generic follow-up answer
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

${conversationContext}

User's follow-up question: ${question}

INSTRUCTIONS for follow-up answers:
- Answer the specific question directly and concisely
- Reference previous analysis where relevant
- Don't repeat the full 5-part structure unless specifically asked for a full review
- Be conversational and helpful
- Keep answers focused on the question asked, not the entire product overview
- Never end mid-sentence. Complete your thoughts.
`;
    } else {
      // For initial product analysis
      prompt = `
You are an AI Product Advisor.

Product: ${product}
Budget: ${budget || "Not provided"}
Product Link: ${link || "Not provided"}

User Question: ${question || `Tell me about ${product}. Is it worth buying? What are the pros and cons?`}

Instructions:
- Keep the answer clear, useful, and detailed
- Mention budget suitability if budget is given
- Give at least 5 pros and 5 cons when asking for pros/cons
- If asked for alternatives, provide at least 3 alternatives with short pros and cons for each
- If alternatives are not asked, do not include an alternatives section
- Include final verdict and "Buy now vs wait" guidance
- Keep response readable for website users with headings and bullet points
- Never end mid-sentence. If running out of space, finish with a short final verdict.

Preferred output format:
1) Quick Summary (2-3 lines)
2) Pros
3) Cons
4) Alternatives (only if user asks)
5) Final Verdict
`;
    }

    const ollamaResponse = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: selectedModel,
        prompt,
        stream: true,
        keep_alive: "30m",
        options: {
          temperature: 0.3,
          num_predict: -1
        }
      })
    });

    if (!ollamaResponse.ok) {
      throw new Error("Failed to connect to Ollama");
    }

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");

    const reader = ollamaResponse.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";
    const writeResponseChunk = (rawLine) => {
      const line = String(rawLine || "").trim();
      if (!line) return;

      try {
        const json = JSON.parse(line);
        if (json.response) {
          res.write(json.response);
        }
      } catch {
        // ignore bad chunks
      }
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop();

      for (const line of lines) {
        writeResponseChunk(line);
      }
    }

    // Flush remaining decoder text and parse any final JSON line without a trailing newline.
    buffer += decoder.decode();
    writeResponseChunk(buffer);

    res.end();
  } catch (error) {
    console.error("Backend error:", error.message);
    res.status(500).end("Failed to get response from Ollama.");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
