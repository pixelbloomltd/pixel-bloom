import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Mail, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const subscribeMutation = trpc.newsletter.subscribe.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      await subscribeMutation.mutateAsync({ email });
      toast.success("Thanks for subscribing! Check your inbox for confirmation.");
      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-[#9B87B5] to-[#7B6B95] rounded-lg p-8 text-white">
      <div className="flex items-start gap-4 mb-6">
        <div className="bg-white/10 p-3 rounded-lg">
          <Mail className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-2">Stay in the Loop</h3>
          <p className="text-white/90">
            Get the latest insights on creative production, marketing trends, and exclusive offers.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
          disabled={isSubmitting}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-white text-[#9B87B5] hover:bg-white/90 font-semibold"
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Subscribe"
          )}
        </Button>
      </form>

      <p className="text-xs text-white/70 mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  );
}
