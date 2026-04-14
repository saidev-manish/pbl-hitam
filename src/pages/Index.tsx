import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { ReferenceIdForm } from "@/components/chat/ReferenceIdForm";
import { OrderStatus } from "@/components/chat/OrderStatus";
import { SolutionComparison } from "@/components/comparison/SolutionComparison";
import { Bot, MessageCircle, Zap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleReferenceIdSubmit = (id: string) => {
    setReferenceId(id);
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-primary" />
              <span className="font-semibold">Customer Support</span>
            </div>
            <Button
              onClick={() => window.location.href = "http://localhost:8082/dashboard"}
              className="gap-2"
              size="sm"
            >
              <Sparkles className="w-4 h-4" />
              AI Product Advisor
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 subtle-gradient opacity-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

        <div className="container relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full mb-6">
              <Bot className="w-4 h-4 text-accent-foreground" />
              <span className="text-sm font-medium text-accent-foreground">AI-Powered Support</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Customer Service
              <br />
              <span className="chat-gradient bg-clip-text text-transparent">Reimagined</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Experience intelligent customer support powered by GPT. Handle queries naturally,
              resolve issues faster, and deliver exceptional service 24/7.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>Natural Conversations</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Instant Responses</span>
              </div>
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-primary" />
                <span>Context-Aware</span>
              </div>
            </div>
          </motion.div>

          {/* Chat Demo - Show Reference ID form first, then order status and chat */}
          {!referenceId ? (
            <ReferenceIdForm onSubmit={handleReferenceIdSubmit} />
          ) : (
            <>
              <OrderStatus referenceId={referenceId} />
              <ChatWindow referenceId={referenceId} />
            </>
          )}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="container px-4 pb-20">
        <SolutionComparison />
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>
            Powered by GPT • Demonstrating modern customer service solutions
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
