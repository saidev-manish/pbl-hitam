import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, Search, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { getOrderByCustomerEmail, getOrderByReferenceId, getReferenceSuggestions, validateOrderIdentity } from "@/lib/orders";

interface ReferenceIdFormProps {
  onSubmit: (referenceId: string) => void;
}

const DEFAULT_SAMPLE_IDS = ["REF10001", "REF10002", "REF10003", "REF10004", "REF10005"];
const DEFAULT_SAMPLE_EMAILS = [
  "user1@gmail.com",
  "user2@gmail.com",
  "user3@gmail.com",
  "user4@gmail.com",
  "user5@gmail.com",
];

export function ReferenceIdForm({ onSubmit }: ReferenceIdFormProps) {
  const [referenceId, setReferenceId] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sampleIds, setSampleIds] = useState<string[]>([]);
  const [sampleEmails, setSampleEmails] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;

    const fillEmailFromReferenceId = async () => {
      const normalizedReferenceId = referenceId.trim();
      if (!normalizedReferenceId || email.trim()) return;

      const order = await getOrderByReferenceId(normalizedReferenceId);
      if (cancelled || !order?.Customer_Email) return;

      setEmail(order.Customer_Email);
    };

    void fillEmailFromReferenceId();

    return () => {
      cancelled = true;
    };
  }, [referenceId, email]);

  useEffect(() => {
    let cancelled = false;

    const fillReferenceIdFromEmail = async () => {
      const normalizedEmail = email.trim();
      if (!normalizedEmail || referenceId.trim()) return;

      const order = await getOrderByCustomerEmail(normalizedEmail);
      if (cancelled || !order?.Order_ID) return;

      setReferenceId(order.Order_ID);
    };

    void fillReferenceIdFromEmail();

    return () => {
      cancelled = true;
    };
  }, [email, referenceId]);

  useEffect(() => {
    let cancelled = false;

    const fetchSuggestions = async () => {
      const suggestions = await getReferenceSuggestions();
      if (cancelled) return;

      const mergedIds = [...DEFAULT_SAMPLE_IDS, ...suggestions.referenceIds].filter(
        (value, index, array) => array.indexOf(value) === index,
      );
      const mergedEmails = [...DEFAULT_SAMPLE_EMAILS, ...suggestions.emails].filter(
        (value, index, array) => array.indexOf(value) === index,
      );

      setSampleIds(mergedIds.slice(0, 8));
      setSampleEmails(mergedEmails.slice(0, 8));
    };

    void fetchSuggestions();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSampleIdClick = (sampleId: string) => {
    setReferenceId(sampleId);
  };

  const handleSampleEmailClick = (sampleEmail: string) => {
    setEmail(sampleEmail);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!referenceId.trim()) {
      toast.error("Please enter a valid Reference ID or Track ID");
      return;
    }

    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      toast.error("Please enter a valid email format");
      return;
    }

    setIsSubmitting(true);

    try {
      const isValid = await validateOrderIdentity(referenceId.trim(), email.trim());

      if (!isValid) {
        toast.error("Reference ID and email do not match our records");
        return;
      }

      onSubmit(referenceId.trim());
    } catch (error) {
      console.error("Reference validation failed", error);
      toast.error("Reference ID and email do not match our records");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto bg-card rounded-2xl shadow-card overflow-hidden border border-border"
    >
      {/* Header */}
      <div className="chat-gradient px-6 py-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-foreground/20 flex items-center justify-center">
          <Package className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-semibold text-primary-foreground mb-2">
          Welcome to Customer Support
        </h2>
        <p className="text-sm text-primary-foreground/80">
          Enter your Reference ID/Track ID and Email to get started
        </p>
      </div>

      {/* Form */}
      <div className="p-6 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="referenceId" className="text-foreground font-medium">
              Reference ID / Track ID
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="referenceId"
                type="text"
                placeholder="e.g., REF10001"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                className="pl-10 h-12 text-base"
                disabled={isSubmitting}
                autoFocus
              />
            </div>
            <p className="text-xs text-muted-foreground">
              You can find your ID in your order confirmation email
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-medium">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="e.g., your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 text-base"
                disabled={isSubmitting}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              We'll use this to verify your order
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-medium"
            disabled={isSubmitting || !referenceId.trim() || !email.trim()}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                />
                Verifying...
              </span>
            ) : (
              "Continue to Support Chat"
            )}
          </Button>
        </form>

        <div className="pt-4 border-t border-border space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Try with sample IDs:
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleIds.map((sampleId) => (
                <button
                  key={sampleId}
                  type="button"
                  onClick={() => handleSampleIdClick(sampleId)}
                  className="px-3 py-1.5 text-xs font-mono bg-muted hover:bg-muted/80 text-muted-foreground rounded-md border border-border transition-colors"
                  disabled={isSubmitting}
                >
                  {sampleId}
                </button>
              ))}
              {sampleIds.length === 0 && (
                <p className="text-xs text-muted-foreground">No sample IDs available yet</p>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Try with sample emails:
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleEmails.map((sampleEmail) => (
                <button
                  key={sampleEmail}
                  type="button"
                  onClick={() => handleSampleEmailClick(sampleEmail)}
                  className="px-3 py-1.5 text-xs font-mono bg-muted hover:bg-muted/80 text-muted-foreground rounded-md border border-border transition-colors"
                  disabled={isSubmitting}
                >
                  {sampleEmail}
                </button>
              ))}
              {sampleEmails.length === 0 && (
                <p className="text-xs text-muted-foreground">No sample emails available yet</p>
              )}
            </div>
          </div>
          
          <p className="text-xs text-center text-muted-foreground pt-2">
            Need help finding your ID?{" "}
            <a href="#" className="text-primary hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
