import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Tag, Package } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import AIAssistantCard from "@/components/AIAssistantCard";
import PriceComparison from "@/components/PriceComparison";
import ChatPanel from "@/components/ChatPanel";
import ReviewsSection from "@/components/ReviewsSection";
import type { Product, AISummary, CompetitorPrice, Review, ChatQuestion } from "@/types";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [summary, setSummary] = useState<AISummary | null>(null);
  const [prices, setPrices] = useState<CompetitorPrice[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      if (!slug) return;

      const { data: productData } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!productData) {
        setIsLoading(false);
        return;
      }

      const p = productData as unknown as Product;
      setProduct(p);

      const [summaryRes, pricesRes, reviewsRes, chatRes] = await Promise.all([
        supabase.from("ai_summaries").select("*").eq("product_id", p.id).order("created_at", { ascending: false }).limit(1),
        supabase.from("competitor_prices").select("*").eq("product_id", p.id),
        supabase.from("reviews").select("*").eq("product_id", p.id).order("created_at", { ascending: false }),
        supabase.from("chat_questions").select("*").eq("product_id", p.id).order("created_at", { ascending: true }),
      ]);

      if (summaryRes.data?.[0]) setSummary(summaryRes.data[0] as unknown as AISummary);
      if (pricesRes.data) setPrices(pricesRes.data as unknown as CompetitorPrice[]);
      if (reviewsRes.data) setReviews(reviewsRes.data as unknown as Review[]);
      if (chatRes.data) setChatHistory(chatRes.data as unknown as ChatQuestion[]);

      setIsLoading(false);
    };

    fetchAll();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse-soft space-y-6">
            <div className="h-6 bg-muted rounded w-24" />
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-xl" />
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="h-10 bg-muted rounded w-1/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Product not found</h2>
          <Link to="/products" className="text-primary hover:underline text-sm">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to products
        </Link>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Product Info */}
          <div className="lg:col-span-3 space-y-6">
            {/* Image */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.brand}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs font-medium text-muted-foreground">{product.category}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-3">{product.title}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-warning text-warning" />
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.review_count.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Tag className="h-4 w-4 text-success" />
                  <span className="text-sm text-success font-medium">{product.availability === "in_stock" ? "In Stock" : product.availability}</span>
                </div>
              </div>
              <p className="text-2xl font-bold mb-4">${product.current_price.toFixed(2)}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{product.description}</p>

              {/* Specs */}
              {Object.keys(product.specs).length > 0 && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="font-bold">Specifications</h3>
                  </div>
                  <div className="divide-y divide-border">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="px-6 py-3 flex justify-between">
                        <span className="text-sm text-muted-foreground">{key}</span>
                        <span className="text-sm font-medium">{String(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Reviews */}
            <ReviewsSection reviews={reviews} />
          </div>

          {/* Right: AI Assistant Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="lg:sticky lg:top-24">
              <AIAssistantCard summary={summary} />
              <div className="mt-6">
                <PriceComparison
                  prices={prices}
                  currentPrice={product.current_price}
                  merchantName={product.merchant_name}
                />
              </div>
              <div className="mt-6">
                <ChatPanel productId={product.id} initialQuestions={chatHistory} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
