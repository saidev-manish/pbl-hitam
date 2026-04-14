import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowLeft, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const inferProductFromMessage = (message: string): string => {
  const trimmed = message.trim();
  if (!trimmed) return "";

  const tellMeAboutMatch = trimmed.match(/tell me about\s+(.+?)(?:\.|\?|$)/i);
  if (tellMeAboutMatch?.[1]) {
    return tellMeAboutMatch[1].trim();
  }

  const lowered = trimmed.toLowerCase();
  const isLikelyStandaloneProduct =
    !trimmed.includes("?") &&
    trimmed.split(/\s+/).length <= 8 &&
    !lowered.startsWith("what ") &&
    !lowered.startsWith("is ") &&
    !lowered.startsWith("should ") &&
    !lowered.startsWith("which ") &&
    !lowered.startsWith("compare ") &&
    !lowered.startsWith("tell me ");

  return isLikelyStandaloneProduct ? trimmed : "";
};

const ProductAdvisor = () => {
  const navigate = useNavigate();
  const [productName, setProductName] = useState("");
  const [productLink, setProductLink] = useState("");
  const [budget, setBudget] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasStartedChat, setHasStartedChat] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = productName.trim();
    const trimmedLink = productLink.trim();

    if (!trimmedName && !trimmedLink) {
      toast.error("Please enter a product name or product link");
      return;
    }

    if (trimmedLink) {
      try {
        new URL(trimmedLink);
      } catch {
        toast.error("Please enter a valid product link");
        return;
      }
    }

    let resolvedName = trimmedName;
    if (!resolvedName && trimmedLink) {
      try {
        const parsed = new URL(trimmedLink);
        const pathParts = parsed.pathname.split("/").filter(Boolean);
        const lastSegment = pathParts[pathParts.length - 1] || parsed.hostname;
        resolvedName = decodeURIComponent(lastSegment)
          .replace(/[-_]+/g, " ")
          .replace(/\s+/g, " ")
          .trim();
      } catch {
        resolvedName = "this product";
      }
      setProductName(resolvedName);
    }

    setHasStartedChat(true);
    const linkContext = trimmedLink ? ` Product link: ${trimmedLink}.` : "";
    const subject = resolvedName || "this product";
    handleSendMessage(`Tell me about ${subject}.${linkContext} Is it worth buying? What are the pros and cons?`);
  };

  const handleSendMessage = async (messageText?: string) => {
    if (isLoading) return;

    const text = messageText || currentInput;
    if (!text.trim()) return;

    const inferredProduct = inferProductFromMessage(text);
    const activeProduct = inferredProduct || productName;

    if (inferredProduct && inferredProduct !== productName) {
      setProductName(inferredProduct);
    }

    const userMsg: Message = { role: "user", content: text };
    const placeholderMsg: Message = { role: "assistant", content: "AI is thinking..." };
    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
    setCurrentInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/product-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          product: activeProduct,
          question: text,
          budget: budget || undefined,
          link: productLink || undefined,
          conversationHistory: messages
        })
      });

      if (!response.ok || !response.body) {
        setMessages((prev) => {
          const next = [...prev];
          const lastIndex = next.length - 1;
          if (lastIndex >= 0 && next[lastIndex]?.role === "assistant") {
            next[lastIndex] = { role: "assistant", content: "Failed to get response." };
          }
          return next;
        });
        return;
      }

      setMessages((prev) => {
        const next = [...prev];
        const lastIndex = next.length - 1;
        if (lastIndex >= 0 && next[lastIndex]?.role === "assistant") {
          next[lastIndex] = { role: "assistant", content: "" };
        }
        return next;
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let streamedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        streamedText += chunk;

        setMessages((prev) => {
          const next = [...prev];
          const lastIndex = next.length - 1;
          if (lastIndex >= 0 && next[lastIndex]?.role === "assistant") {
            next[lastIndex] = { role: "assistant", content: streamedText };
          }
          return next;
        });
      }

      if (!streamedText.trim()) {
        setMessages((prev) => {
          const next = [...prev];
          const lastIndex = next.length - 1;
          if (lastIndex >= 0 && next[lastIndex]?.role === "assistant") {
            next[lastIndex] = {
              role: "assistant",
              content: "No response generated. Please try again or ask a shorter question."
            };
          }
          return next;
        });
      }
    } catch (error) {
      console.error("Error:", error);
      const message = "Could not connect to backend or Ollama.";

      toast.error(message);
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: message }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold">AI Product Advisor</h1>
            </div>
            <div className="w-16" /> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {!hasStartedChat ? (
            /* Product Name Entry Form */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="p-8 text-center space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full chat-gradient flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-primary-foreground" />
                </div>
                
                <div>
                  <h2 className="text-2xl font-bold mb-2">AI Product Advisor</h2>
                  <p className="text-muted-foreground">
                    Get personalized advice on any product. Ask if it's worth buying,
                    compare features, or get recommendations!
                  </p>
                </div>

                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <div className="text-left space-y-2">
                    <label className="text-sm font-medium">
                      What product would you like to know about?
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., iPhone 15 Pro, Sony WH-1000XM5, Nike Air Max"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="h-12 text-base"
                      autoFocus
                    />
                  </div>

                  <div className="text-left space-y-2">
                    <label className="text-sm font-medium">
                      Budget (optional)
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., ₹50,000, 100000 INR"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="h-12 text-base"
                    />
                  </div>

                  <div className="text-left space-y-2">
                    <label className="text-sm font-medium">
                      Product link (optional)
                    </label>
                    <Input
                      type="url"
                      placeholder="https://example.com/product-page"
                      value={productLink}
                      onChange={(e) => setProductLink(e.target.value)}
                      className="h-12 text-base"
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full">
                    Get AI Advice
                    <Sparkles className="w-4 h-4 ml-2" />
                  </Button>
                </form>

                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    💡 Try asking: "Is it worth buying?", "What are the alternatives?", 
                    "Should I wait for a sale?"
                  </p>
                </div>
              </Card>
            </motion.div>
          ) : (
            /* Chat Interface */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {/* Product Badge */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Analyzing: {productName || "this product"}</span>
                </div>
                {productLink.trim() && (
                  <div className="mt-2 text-sm text-muted-foreground break-all">
                    Link: <a href={productLink} target="_blank" rel="noreferrer" className="underline underline-offset-2">{productLink}</a>
                  </div>
                )}
              </div>

              {/* Chat Messages */}
              <Card className="h-[500px] flex flex-col">
                <div
                  ref={messagesContainerRef}
                  className="flex-1 overflow-y-auto p-6 space-y-4"
                >
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        {msg.role === "assistant" ? (
                          <p className="text-sm whitespace-pre-wrap leading-relaxed text-foreground">{msg.content}</p>
                        ) : (
                          <p className="text-sm">{msg.content}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  
                  <AnimatePresence>
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-start"
                      >
                        <div className="bg-muted rounded-2xl px-4 py-3">
                          <div className="flex items-center gap-2">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            >
                              <Sparkles className="w-4 h-4 text-primary" />
                            </motion.div>
                            <span className="text-sm text-muted-foreground">AI is thinking...</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Input Area */}
                <div className="border-t border-border p-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      type="text"
                      placeholder="Ask anything about this product..."
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      disabled={isLoading}
                      className="flex-1"
                    />
                    <Button type="submit" disabled={isLoading || !currentInput.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </Card>

              {/* Quick Questions */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  "Is it worth the price?",
                  "What are alternatives?",
                  "Should I wait for a sale?",
                  "What do reviews say?"
                ].map((question) => (
                  <Button
                    key={question}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage(question)}
                    disabled={isLoading}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductAdvisor;
