import { motion } from "framer-motion";
import { Package, RotateCcw, CreditCard, HelpCircle, Truck, MessageSquare } from "lucide-react";

interface QuickActionsProps {
  onSelect: (action: string) => void;
}

const quickActions = [
  { icon: Package, label: "Order Status", query: "I'd like to check my order status" },
  { icon: RotateCcw, label: "Returns", query: "I need help with a return or refund" },
  { icon: Truck, label: "Shipping", query: "I have a question about shipping" },
  { icon: CreditCard, label: "Payment", query: "I have a payment issue" },
  { icon: HelpCircle, label: "Product Info", query: "I need product information" },
  { icon: MessageSquare, label: "Other", query: "I have a general question" },
];

export function QuickActions({ onSelect }: QuickActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-wrap gap-2 justify-center"
    >
      {quickActions.map((action, index) => (
        <motion.button
          key={action.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(action.query)}
          className="flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-full shadow-soft hover:shadow-card hover:border-primary/30 transition-all duration-200"
        >
          <action.icon className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">{action.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
