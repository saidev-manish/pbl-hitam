import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Sparkles } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { QuickActions } from "./QuickActions";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { getOrderByReferenceId } from "@/lib/orders";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
const CHAT_API_KEY = import.meta.env.VITE_CHAT_API_KEY;
const CHAT_TIMEOUT_MS = 8000;
const QUICK_REPLY_DELAY_MS = 3000;

interface ChatWindowProps {
  referenceId?: string;
}

export function ChatWindow({ referenceId }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  
  const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const isOrderStatusQuestion = (text: string) => {
    const normalized = text.toLowerCase();
    return (
      normalized.includes("order status") ||
      normalized.includes("check my order") ||
      normalized.includes("where is my order") ||
      normalized.includes("order update")
    );
  };

  const buildOrderStatusReply = async () => {
    if (!referenceId) {
      return "Please share your reference ID so I can check your order status.";
    }

    const order = await getOrderByReferenceId(referenceId);
    if (!order) {
      return `I couldn't find an order for reference ID ${referenceId}. Please check the ID and try again.`;
    }

    const status = (order.Delivery_Status ?? "Processing").trim();
    const deliveryDate = (order.Estimated_Delivery_Date ?? "N/A").trim();

    if (status.toLowerCase().includes("deliver")) {
      return `Your order is delivered already.\nReference ID: ${referenceId}\nStatus: ${status}`;
    }

    return `Your order is not delivered yet.\nReference ID: ${referenceId}\nCurrent status: ${status}\nExpected delivery: ${deliveryDate}`;
  };

  const fallbackProductPriceInr = (productName: string) => {
    const normalized = productName.toLowerCase();

    if (normalized.includes("iphone 14")) return 79999;
    if (normalized.includes("oneplus 11")) return 56999;
    if (normalized.includes("samsung galaxy s23")) return 74999;
    if (normalized.includes("ipad air")) return 59999;
    if (normalized.includes("apple watch series 9")) return 41999;
    if (normalized.includes("sony wh-1000xm5")) return 29999;
    if (normalized.includes("dell inspiron laptop")) return 65999;
    if (normalized.includes("hp pavilion laptop")) return 62999;

    return 9999;
  };

  const parseAmountInr = (rawAmount: string | null | undefined, productName: string) => {
    const parsed = Number.parseFloat(String(rawAmount ?? "").replace(/[^\d.-]/g, ""));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallbackProductPriceInr(productName);
  };

  const formatInr = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const readSpec = (value: string | null | undefined) => {
    const text = (value ?? "").trim();
    return text || "N/A";
  };

  const isMeaningfulSpec = (value: string | null | undefined) => {
    const normalized = (value ?? "").trim().toLowerCase();
    return normalized !== "" && normalized !== "n/a";
  };

  const buildFastSupportReply = async (text: string) => {
    const normalized = text.toLowerCase();

    if (normalized.includes("return") || normalized.includes("refund")) {
      return "Returns & Refunds:\n1) Returns are available for eligible items within the return window.\n2) Keep the product in original condition and packaging.\n3) Share the return reason and I will guide your next step.";
    }

    if (normalized.includes("shipping") || normalized.includes("delivery") || normalized.includes("courier")) {
      if (!referenceId) {
        return "Shipping:\nPlease share your reference ID so I can show your latest shipping and delivery details.";
      }

      const order = await getOrderByReferenceId(referenceId);
      if (!order) {
        return `Shipping:\nI couldn't find shipping details for reference ID ${referenceId}. Please verify the ID and try again.`;
      }

      const orderDate = order.Order_Date ?? "N/A";
      const status = order.Delivery_Status ?? "Processing";
      const expectedDelivery = order.Estimated_Delivery_Date ?? "N/A";
      const shippingAddress = order.Shipping_Address ?? "N/A";
      const productName = order.Product_Name ?? "N/A";
      const paymentStatus = order.Payment_Status ?? "N/A";

      return [
        "Shipping:",
        `Reference ID: ${referenceId}`,
        `Product: ${productName}`,
        `Order Date: ${orderDate}`,
        `Current Status: ${status}`,
        `Expected Delivery Date: ${expectedDelivery}`,
        `Shipping Address: ${shippingAddress}`,
        `Payment Status: ${paymentStatus}`,
      ].join("\n");
    }

    if (normalized.includes("payment") || normalized.includes("paid") || normalized.includes("failed")) {
      if (!referenceId) {
        return "Payment:\nPlease share your reference ID so I can show payment status and amount details.";
      }

      const order = await getOrderByReferenceId(referenceId);
      if (!order) {
        return `Payment:\nI couldn't find payment details for reference ID ${referenceId}. Please verify the ID and try again.`;
      }

      const productName = order.Product_Name ?? "N/A";
      const quantity = Number.parseInt(String(order.Quantity ?? "1"), 10);
      const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
      const unitPrice = parseAmountInr(order.amount, productName);
      const totalPayable = unitPrice * safeQuantity;
      const paymentStatus = (order.Payment_Status ?? "Pending").trim();

      const statusNote = paymentStatus.toLowerCase().includes("paid")
        ? "Payment is completed for this order."
        : paymentStatus.toLowerCase().includes("pending")
          ? "Payment is pending. If amount was debited already, please wait briefly for update."
          : paymentStatus.toLowerCase().includes("refund")
            ? "Payment was refunded for this order."
            : paymentStatus.toLowerCase().includes("cod")
              ? "This order is marked as Cash on Delivery (COD)."
              : "Please review the payment status and contact support if it looks incorrect.";

      return [
        "Payment:",
        `Reference ID: ${referenceId}`,
        `Product: ${productName}`,
        `Quantity: ${safeQuantity}`,
        `Unit Price: ${formatInr(unitPrice)}`,
        `Total Payable: ${formatInr(totalPayable)}`,
        `Payment Status: ${paymentStatus}`,
        `Note: ${statusNote}`,
      ].join("\n");
    }

    if (normalized.includes("product") || normalized.includes("info") || normalized.includes("spec")) {
      if (!referenceId) {
        return "Product Info:\nPlease share your reference ID so I can fetch product specifications.";
      }

      const order = await getOrderByReferenceId(referenceId);
      if (!order) {
        return `Product Info:\nI couldn't find product details for reference ID ${referenceId}. Please verify the ID and try again.`;
      }

      const specLines = [
        ["Device Type", order.Device_Type],
        ["RAM", order.RAM],
        ["Storage", order.Storage],
        ["SSD", order.SSD],
        ["Graphics", order.Graphics],
        ["Processor", order.Processor],
      ]
        .filter(([, value]) => isMeaningfulSpec(value))
        .map(([label, value]) => `${label}: ${String(value).trim()}`);

      const noteLine = isMeaningfulSpec(order.Specs_Note)
        ? `Note: ${String(order.Specs_Note).trim()}`
        : null;

      return [
        "Product Info:",
        `Reference ID: ${referenceId}`,
        `Product: ${readSpec(order.Product_Name)}`,
        ...specLines,
        ...(noteLine ? [noteLine] : []),
      ].join("\n");
    }

    if (normalized.includes("help") || normalized.includes("question") || normalized.includes("issue")) {
      return "Other:\nI can help with order status, returns, shipping, payment, and product info. Tell me your exact issue and I’ll provide a quick step-by-step response.";
    }

    return null;
  };

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const streamChat = async (userMessage: string) => {
    const userMsg: Message = { role: "user", content: userMessage };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setShowQuickActions(false); // Hide quick actions when sending message

    try {
      const isOrderStatusQuery = isOrderStatusQuestion(userMessage);

      if (isOrderStatusQuery) {
        await wait(QUICK_REPLY_DELAY_MS);
        const statusReply = await buildOrderStatusReply();
        setMessages((prev) => [...prev, { role: "assistant", content: statusReply }]);
        setShowQuickActions(true);
        return;
      }

      const fastReply = await buildFastSupportReply(userMessage);
      if (fastReply) {
        await wait(QUICK_REPLY_DELAY_MS);
        setMessages((prev) => [...prev, { role: "assistant", content: fastReply }]);
        setShowQuickActions(true);
        return;
      }

      // Include system context with reference ID so AI knows customer has already provided it
      const contextMessage: Message = {
        role: "user",
        content: `[SYSTEM CONTEXT: Customer has already authenticated with Reference ID: ${referenceId}. Do not ask for their ID, email, or any identification again. Their order information is already available.]

Customer question: ${userMessage}`
      };
      
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          "x-api-key": CHAT_API_KEY,
        },
        signal: controller.signal,
        body: JSON.stringify({ messages: [...messages, contextMessage] }),
      });

      window.clearTimeout(timeoutId);

      if (!resp.ok) {
        const errorData = await resp.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to get response");
      }

      if (!resp.body) throw new Error("No response body");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: assistantContent }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
      
      // Show quick actions after order status response
      if (isOrderStatusQuery) {
        setShowQuickActions(true);
      }
    } catch (error) {
      console.error("Chat error:", error);
      const fallback =
        "Response is taking longer than expected. For instant help, ask about order status, returns, shipping, payment, or product info.";
      setMessages((prev) => [...prev, { role: "assistant", content: fallback }]);
      toast.error("Taking longer than expected. Showing quick help.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto bg-card rounded-2xl shadow-card overflow-hidden border border-border"
    >
      {/* Header */}
      <div className="chat-gradient px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-primary-foreground">Customer Support</h2>
          <p className="text-sm text-primary-foreground/80">Powered by GPT</p>
        </div>
        {referenceId && (
          <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30">
            ID: {referenceId}
          </Badge>
        )}
        <Sparkles className="w-5 h-5 text-primary-foreground/60" />
      </div>

      {/* Messages */}
      <div ref={messagesContainerRef} className="h-[400px] overflow-y-auto p-4 space-y-4 subtle-gradient">
        {messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex flex-col items-center justify-center gap-6 text-center px-4"
          >
            <div className="w-16 h-16 rounded-2xl chat-gradient flex items-center justify-center shadow-button">
              <MessageSquare className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                How can we help you today?
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Ask me anything about orders, returns, shipping, or any other questions you might have.
              </p>
            </div>
            <QuickActions onSelect={streamChat} />
          </motion.div>
        ) : (
          <>
            {messages.map((msg, idx) => (
              <ChatMessage key={idx} role={msg.role} content={msg.content} />
            ))}
            <AnimatePresence>
              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <TypingIndicator />
              )}
            </AnimatePresence>
            {/* Show Quick Actions after order status query */}
            <AnimatePresence>
              {showQuickActions && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="pt-4"
                >
                  <p className="text-sm text-muted-foreground text-center mb-3">
                    What else can I help you with?
                  </p>
                  <QuickActions onSelect={streamChat} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={streamChat} isLoading={isLoading} disabled={isLoading} />
    </motion.div>
  );
}
