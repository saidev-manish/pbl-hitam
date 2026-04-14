import { Sparkles, ThumbsUp, ThumbsDown, Target, AlertTriangle, Shield } from "lucide-react";
import type { AISummary } from "@/types";

interface AIAssistantCardProps {
  summary: AISummary | null;
  isLoading?: boolean;
}

const ConfidenceBadge = ({ score }: { score: number }) => {
  const pct = Math.round(score * 100);
  const color = pct >= 85 ? "text-success" : pct >= 70 ? "text-warning" : "text-destructive";
  return (
    <div className="flex items-center gap-2">
      <Shield className={`h-5 w-5 ${color}`} />
      <span className={`text-sm font-bold ${color}`}>{pct}% confidence</span>
    </div>
  );
};

const SectionList = ({ items, icon: Icon, title, colorClass }: { items: string[]; icon: React.ElementType; title: string; colorClass: string }) => (
  <div>
    <div className="flex items-center gap-2 mb-2">
      <Icon className={`h-4 w-4 ${colorClass}`} />
      <h4 className="font-semibold text-sm">{title}</h4>
    </div>
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
          <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${colorClass.replace("text-", "bg-")}`} />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const SkeletonCard = () => (
  <div className="bg-card rounded-xl border border-border p-6 space-y-4 animate-pulse-soft">
    <div className="h-5 bg-muted rounded w-2/3" />
    <div className="h-4 bg-muted rounded w-full" />
    <div className="h-4 bg-muted rounded w-5/6" />
    <div className="space-y-2 mt-4">
      {[1, 2, 3].map(i => <div key={i} className="h-3 bg-muted rounded w-3/4" />)}
    </div>
  </div>
);

const AIAssistantCard = ({ summary, isLoading }: AIAssistantCardProps) => {
  if (isLoading) return <SkeletonCard />;

  if (!summary) {
    return (
      <div className="bg-card rounded-xl border border-border p-6 text-center">
        <Sparkles className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">No AI summary available yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-elevated">
      <div className="gradient-primary px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
          <h3 className="font-bold text-primary-foreground">AI Assistant</h3>
        </div>
        <ConfidenceBadge score={summary.confidence_score} />
      </div>
      <div className="p-6 space-y-5">
        <p className="text-sm leading-relaxed text-foreground">{summary.short_summary}</p>

        <div className="grid sm:grid-cols-2 gap-4">
          <SectionList items={summary.pros as string[]} icon={ThumbsUp} title="Pros" colorClass="text-success" />
          <SectionList items={summary.cons as string[]} icon={ThumbsDown} title="Cons" colorClass="text-destructive" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <SectionList items={summary.best_for as string[]} icon={Target} title="Best For" colorClass="text-primary" />
          <SectionList items={summary.not_ideal_for as string[]} icon={AlertTriangle} title="Not Ideal For" colorClass="text-warning" />
        </div>

        {(summary.concerns as string[]).length > 0 && (
          <div className="bg-destructive/5 rounded-lg p-4">
            <SectionList items={summary.concerns as string[]} icon={AlertTriangle} title="Concerns" colorClass="text-destructive" />
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistantCard;
