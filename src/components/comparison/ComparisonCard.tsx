import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ComparisonCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  useCases: string[];
  index: number;
  isActive?: boolean;
}

export function ComparisonCard({
  icon: Icon,
  title,
  description,
  pros,
  cons,
  useCases,
  index,
  isActive,
}: ComparisonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`relative bg-card rounded-2xl p-6 shadow-card border transition-all duration-300 ${
        isActive
          ? "border-primary ring-2 ring-primary/20"
          : "border-border hover:border-primary/30"
      }`}
    >
      {isActive && (
        <span className="absolute -top-3 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
          Active Demo
        </span>
      )}
      
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          isActive ? "chat-gradient" : "bg-accent"
        }`}>
          <Icon className={`w-6 h-6 ${isActive ? "text-primary-foreground" : "text-accent-foreground"}`} />
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>
      
      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{description}</p>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">Pros</h4>
          <ul className="space-y-1.5">
            {pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary mt-1">✓</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-destructive mb-2">Cons</h4>
          <ul className="space-y-1.5">
            {cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-destructive mt-1">✗</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Best For</h4>
          <div className="flex flex-wrap gap-2">
            {useCases.map((useCase, i) => (
              <span key={i} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
