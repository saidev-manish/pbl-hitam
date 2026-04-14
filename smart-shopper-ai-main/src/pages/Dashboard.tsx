import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Zap, Package, MessageSquare, Sparkles, Star, RefreshCw, Loader2, ArrowLeft } from "lucide-react";
import type { Product } from "@/types";

const Dashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({ products: 0, reviews: 0, summaries: 0, questions: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [regenerating, setRegenerating] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      const [productsRes, reviewsCount, summariesCount, questionsCount] = await Promise.all([
        supabase.from("products").select("*").order("created_at"),
        supabase.from("reviews").select("id", { count: "exact", head: true }),
        supabase.from("ai_summaries").select("id", { count: "exact", head: true }),
        supabase.from("chat_questions").select("id", { count: "exact", head: true }),
      ]);

      if (productsRes.data) setProducts(productsRes.data as unknown as Product[]);
      setStats({
        products: productsRes.data?.length || 0,
        reviews: reviewsCount.count || 0,
        summaries: summariesCount.count || 0,
        questions: questionsCount.count || 0,
      });
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const regenerateSummary = async (productId: string) => {
    setRegenerating(productId);
    try {
      const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-summary`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ product_id: productId }),
      });

      if (!resp.ok) throw new Error("Failed");
      toast({ title: "Summary regenerated!" });
    } catch {
      toast({ title: "Failed to regenerate", description: "Check edge function logs.", variant: "destructive" });
    } finally {
      setRegenerating(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const statCards = [
    { label: "Products", value: stats.products, icon: Package, color: "text-primary" },
    { label: "Reviews Indexed", value: stats.reviews, icon: Star, color: "text-warning" },
    { label: "AI Summaries", value: stats.summaries, icon: Sparkles, color: "text-accent" },
    { label: "Questions Asked", value: stats.questions, icon: MessageSquare, color: "text-success" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.location.href = "http://localhost:8081/"}
              title="Back to Helpful Bot Guide"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <Zap className="h-6 w-6 text-primary" />
              <span>Flash AI</span>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/products">
              <Button variant="ghost" size="sm">View Store</Button>
            </Link>

          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map(stat => (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-6 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Product Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-bold">Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Product</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Brand</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Price</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Rating</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <Link to={`/products/${product.slug}`} className="font-medium text-sm hover:text-primary">
                        {product.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{product.brand}</td>
                    <td className="px-6 py-4 text-sm font-medium">${product.current_price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                        <span className="text-sm">{product.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => regenerateSummary(product.id)}
                        disabled={regenerating === product.id}
                      >
                        {regenerating === product.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <RefreshCw className="h-4 w-4" />
                        )}
                        <span className="ml-1">Regenerate AI</span>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
