import { ExternalLink, BadgeCheck, Truck } from "lucide-react";
import type { CompetitorPrice } from "@/types";

interface PriceComparisonProps {
  prices: CompetitorPrice[];
  currentPrice: number;
  merchantName: string;
}

const PriceComparison = ({ prices, currentPrice, merchantName }: PriceComparisonProps) => {
  const allPrices = [
    { store_name: merchantName, price: currentPrice, shipping_cost: 0, delivery_estimate: "In stock", product_link: "", is_best_deal: false },
    ...prices,
  ].sort((a, b) => (a.price + a.shipping_cost) - (b.price + b.shipping_cost));

  // Mark actual best deal
  const bestIdx = 0;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-bold flex items-center gap-2">
          <Truck className="h-5 w-5 text-primary" />
          Price Comparison
        </h3>
      </div>
      <div className="divide-y divide-border">
        {allPrices.map((price, i) => {
          const total = price.price + price.shipping_cost;
          const isBest = i === bestIdx;
          return (
            <div
              key={`${price.store_name}-${i}`}
              className={`px-6 py-4 flex items-center justify-between ${isBest ? "bg-success/5" : ""}`}
            >
              <div className="flex items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{price.store_name}</span>
                    {isBest && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-success bg-success/10 rounded-full px-2 py-0.5">
                        <BadgeCheck className="h-3 w-3" /> Best Deal
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                    {price.shipping_cost > 0 ? (
                      <span>+${price.shipping_cost.toFixed(2)} shipping</span>
                    ) : (
                      <span>Free shipping</span>
                    )}
                    {price.delivery_estimate && <span>• {price.delivery_estimate}</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-bold ${isBest ? "text-success" : "text-foreground"}`}>
                  ${total.toFixed(2)}
                </span>
                {price.product_link && (
                  <a href={price.product_link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PriceComparison;
