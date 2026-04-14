import { Zap, ShoppingBag, BarChart3, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Zap,
    title: "AI-Powered Summaries",
    description: "Get instant, honest product summaries with pros, cons, and confidence scores.",
  },
  {
    icon: BarChart3,
    title: "Price Comparison",
    description: "Compare prices across stores to find the best deal, including shipping costs.",
  },
  {
    icon: MessageSquare,
    title: "Ask Follow-Up Questions",
    description: "Chat with AI about any product — ask if it's worth buying, good for beginners, and more.",
  },
  {
    icon: ShoppingBag,
    title: "Trusted Reviews",
    description: "Aggregated reviews from verified buyers, YouTube, Reddit, and expert blogs.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Zap className="h-6 w-6 text-primary" />
            <span>Flash AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/products">
              <Button variant="ghost" size="sm">Products</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">Admin Login</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Zap className="h-4 w-4" />
              AI-Powered Shopping Assistant
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Shop smarter with{" "}
              <span className="gradient-text">AI-powered product clarity</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Instant summaries, honest pros and cons, and price comparison for every product.
              Make better buying decisions with AI that actually helps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button variant="hero" size="lg" className="text-base px-8">
                  Browse Products
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="hero-outline" size="lg" className="text-base px-8">
                  AI Product Advisor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Everything you need to shop smart</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our AI assistant analyzes reviews, compares prices, and answers your questions — all in one place.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-elevated transition-shadow animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-card rounded-2xl border border-border p-12 text-center shadow-elevated">
          <h2 className="text-3xl font-bold mb-4">Ready to shop smarter?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Browse our product catalog and see Flash AI in action.
          </p>
          <Link to="/products">
            <Button variant="hero" size="lg" className="text-base px-8">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 Flash AI for My Store. Built with AI-powered product intelligence.
        </div>
      </footer>
    </div>
  );
};

export default Index;
