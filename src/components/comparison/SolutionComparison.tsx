import { motion } from "framer-motion";
import { GitBranch, Brain, Sparkles } from "lucide-react";
import { ComparisonCard } from "./ComparisonCard";

const solutions = [
  {
    icon: GitBranch,
    title: "Rule-Based Systems",
    description: "Pattern matching with if-then logic. Predefined responses for specific keywords and phrases.",
    pros: [
      "Predictable and consistent responses",
      "Low cost, no AI services needed",
      "Fast response times",
      "Easy to debug and maintain",
    ],
    cons: [
      "Limited to predefined scenarios",
      "Can't handle complex queries",
      "Requires manual updates",
      "Poor natural language understanding",
    ],
    useCases: ["FAQ bots", "Simple routing", "Order lookups"],
  },
  {
    icon: Brain,
    title: "NLP Libraries",
    description: "Libraries like spaCy, NLTK, or Rasa for intent classification and entity extraction.",
    pros: [
      "Better language understanding",
      "Custom training possible",
      "Works offline (self-hosted)",
      "More flexible than rules",
    ],
    cons: [
      "Requires ML expertise",
      "Training data needed",
      "Complex setup and maintenance",
      "Limited generalization",
    ],
    useCases: ["Intent routing", "Entity extraction", "Sentiment analysis"],
  },
  {
    icon: Sparkles,
    title: "GPT / LLM Models",
    description: "Large language models like GPT-4 for natural, context-aware conversations.",
    pros: [
      "Human-like responses",
      "Handles complex, nuanced queries",
      "Zero-shot learning capabilities",
      "Continuous improvement",
    ],
    cons: [
      "Higher operational costs",
      "Potential for hallucinations",
      "Latency considerations",
      "Requires content moderation",
    ],
    useCases: ["Complex support", "Personalized help", "Multi-turn conversations"],
    isActive: true,
  },
];

export function SolutionComparison() {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Chatbot Solutions Compared
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Different approaches to building customer service bots, each with unique strengths. 
          This demo uses a GPT-powered solution for natural conversations.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {solutions.map((solution, index) => (
          <ComparisonCard
            key={solution.title}
            {...solution}
            index={index}
            isActive={solution.isActive}
          />
        ))}
      </div>
    </section>
  );
}
