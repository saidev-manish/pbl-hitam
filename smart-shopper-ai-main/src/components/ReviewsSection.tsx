import { Star } from "lucide-react";
import type { Review } from "@/types";

interface ReviewsSectionProps {
  reviews: Review[];
}

const sourceColors: Record<string, string> = {
  verified_buyer: "bg-success/10 text-success",
  youtube: "bg-destructive/10 text-destructive",
  reddit: "bg-warning/10 text-warning",
  expert_blog: "bg-primary/10 text-primary",
  manual: "bg-muted text-muted-foreground",
};

const ReviewsSection = ({ reviews }: ReviewsSectionProps) => {
  if (reviews.length === 0) return null;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-bold">Reviews ({reviews.length})</h3>
      </div>
      <div className="divide-y divide-border">
        {reviews.map(review => (
          <div key={review.id} className="px-6 py-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{review.author}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sourceColors[review.source_type] || sourceColors.manual}`}>
                  {review.source_name || review.source_type}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                <span className="text-sm font-medium">{review.rating}</span>
              </div>
            </div>
            {review.title && <p className="font-medium text-sm mb-1">{review.title}</p>}
            <p className="text-sm text-muted-foreground">{review.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;
