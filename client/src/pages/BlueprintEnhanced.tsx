import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertTriangle, Activity, HelpCircle, Info, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getResult } from "@/lib/quizDataEnhanced";
import { QuizResult } from "@/context/QuizContext";

export default function BlueprintEnhanced() {
  const [match, params] = useRoute("/blueprint/:resultId");
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    if (match && params?.resultId) {
      // Parse result ID to reconstruct answers
      const parts = params.resultId.split('_');
      const goal = parts[1]; // e.g., "awareness", "leads", "rebrand", "content"
      
      let mockAnswers: Record<string, string> = {};
      
      if (goal === "awareness") mockAnswers = { q1: "awareness", q2_awareness: "b2b", q3_budget: "medium" };
      else if (goal === "leads") mockAnswers = { q1: "leads", q2_leads: "conversion", q3_budget: "medium" };
      else if (goal === "rebrand") mockAnswers = { q1: "rebrand", q2_rebrand: "positioning", q3_budget: "high" };
      else if (goal === "content") mockAnswers = { q1: "content", q2_content: "social", q3_budget: "low" };
      else mockAnswers = { q1: "other", q3_budget: "medium" };

      const data = getResult(mockAnswers);
      setResult(data);
    }
  }, [match, params]);

  if (!result) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Analyzing your responses...</div>
      </div>
    );
  }

  // Unverified assumptions (system-generated)
  const assumptions = [
    "Your current brand assets are being actively used across channels",
    "Your target audience has been validated through market research",
    "Internal stakeholders are aligned on brand direction and priorities",
    "You have baseline metrics to measure brand performance improvements",
    "Budget allocation reflects strategic priorities rather than tactical urgency"
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* A. Result Tier Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-blue-50 text-blue-700 text-sm font-medium tracking-wide uppercase border border-blue-200">
              System-Generated Analysis
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-[#2D1B2A] mb-6">
              {result.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {result.description}
            </p>
          </motion.div>

          {/* B. Diagnostic Summary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Diagnostic Summary</h2>
            </div>
            
            <div className="space-y-6">
              {/* Diagnosis */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Dimensional Analysis</h3>
                <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                  {result.diagnosis}
                </div>
              </div>

              {/* Primary Bottleneck */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Primary Constraint</h3>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <p className="text-gray-700 leading-relaxed">{result.bottleneck}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* C. Unverified Brand Assumptions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-amber-50 border border-amber-200 p-8 md:p-10 rounded-2xl mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-amber-700" />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">Unverified Assumptions</h2>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              This analysis makes the following assumptions based on typical patterns. These cannot be validated through automation and require human review:
            </p>

            <ul className="space-y-3">
              {assumptions.map((assumption, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                  <span>{assumption}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* D. Automation Disclosure */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-50 border border-gray-200 p-6 rounded-xl mb-12"
          >
            <div className="flex items-start gap-4">
              <Info className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">About This Analysis</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  This diagnostic is generated by an automated system based on your quiz responses. While directionally useful, it cannot account for business context, competitive dynamics, or internal constraints. A human-led Brand Pulse Check would validate these insights, correct inaccuracies, and provide actionable prioritization.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Recommended Package */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-[#2D1B2A] text-white rounded-3xl p-8 md:p-12 relative overflow-hidden mb-12"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center px-4 py-1.5 mb-4 rounded-full bg-white/10 text-white/80 text-sm font-medium tracking-wide uppercase">
                  Directional Recommendation
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                  {result.recommendedPackage.name}
                </h2>
                <p className="text-white/70 max-w-2xl mx-auto">
                  Based on your responses, this solution type may address your stated priorities. Actual scope and approach would be refined through consultation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {result.recommendedPackage.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 text-white/90">
                    <Check className="w-5 h-5 text-[#9D5F8F] mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {result.recommendedPackage.priceRange && (
                <div className="text-center pt-6 border-t border-white/10">
                  <p className="text-white/60 text-sm mb-2">Estimated Investment Range</p>
                  <p className="text-2xl font-semibold text-white">{result.recommendedPackage.priceRange}</p>
                  <p className="text-white/50 text-xs mt-2">Final pricing depends on scope validation and customization</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Phase One: Brand Pulse Check CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white border-2 border-[#9D5F8F] rounded-3xl p-8 md:p-12 text-center"
          >
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2D1B2A] mb-4">
                Validate These Insights
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A <strong>Brand Pulse Check</strong> is a focused, human-led diagnostic that validates quiz findings, corrects assumptions, and delivers brand-specific feedback. It's not a full audit—it's a structured first step toward clarity.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-left">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">What's Included</h4>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• 60-min discovery session</li>
                    <li>• Dimension-by-dimension review</li>
                    <li>• Priority ranking of issues</li>
                    <li>• Next-step recommendations</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Deliverable</h4>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Written diagnostic summary</li>
                    <li>• Validated dimension scores</li>
                    <li>• Corrected assumptions</li>
                    <li>• Actionable next steps</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline</h4>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Schedule within 48 hours</li>
                    <li>• Session: 60 minutes</li>
                    <li>• Report: 3-5 business days</li>
                    <li>• Follow-up: Optional</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact?type=brand-pulse-check">
                  <Button size="lg" className="h-14 px-8 text-lg bg-[#2D1B2A] text-white hover:bg-black">
                    Request Brand Pulse Check <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2 border-gray-300 hover:border-[#9D5F8F]">
                    <Mail className="mr-2 w-5 h-5" /> Contact Us Directly
                  </Button>
                </Link>
              </div>

              <p className="text-sm text-gray-500 mt-6">
                Investment: GH₵ 7,500 ($500) • No commitment to further services required
              </p>
            </div>
          </motion.div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
