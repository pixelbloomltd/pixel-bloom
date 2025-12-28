import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ChevronDown, ChevronUp, Target, TrendingUp, Eye, Users, Zap, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getResult } from "@/lib/quizDataEnhanced";
import { QuizResult } from "@/context/QuizContext";
// import { useQuiz } from "@/context/QuizContext";

export default function Blueprint() {
  const [match, params] = useRoute("/blueprint/:resultId");
  const [result, setResult] = useState<QuizResult | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  // const { state } = useQuiz();

  useEffect(() => {
    if (match && params?.resultId) {
      // Use actual quiz answers from sessionStorage
      const storedAnswers = sessionStorage.getItem('quizAnswers');
      const actualAnswers = storedAnswers ? JSON.parse(storedAnswers) : {};
      
      // If we have actual answers, use them
      if (Object.keys(actualAnswers).length > 0) {
        const data = getResult(actualAnswers);
        setResult(data);
      } else {
        // Fallback: try to reconstruct from URL (for direct links)
        // Parse result ID format: r_{tier}_{budget}
        const parts = params.resultId.split('_');
        const tier = parts[1]; // strong_signals, mixed_signals, weak_signals
        const budget = parts[2]; // high, medium, low, minimal
        
        // Create representative answers based on tier and budget
        let mockAnswers: Record<string, string> = {};
        
        // Set budget answer
        mockAnswers["q8"] = budget || "medium";
        
        // Set other answers based on tier
        if (tier === "strong") {
          mockAnswers = {
            q1: "clear",
            q2: "professional",
            q3: "professional",
            q4: "active",
            q5: "clear",
            q6: "differentiated",
            q7: "high",
            q8: budget || "high"
          };
        } else if (tier === "weak") {
          mockAnswers = {
            q1: "unclear",
            q2: "none",
            q3: "none",
            q4: "none",
            q5: "exploring",
            q6: "no_difference",
            q7: "startup",
            q8: budget || "minimal"
          };
        } else {
          // mixed signals - moderate answers
          mockAnswers = {
            q1: "varies",
            q2: "decent",
            q3: "outdated",
            q4: "occasional",
            q5: "general",
            q6: "unclear_difference",
            q7: "medium",
            q8: budget || "medium"
          };
        }
        
        const data = getResult(mockAnswers);
        setResult(data);
      }
    }
  }, [match, params]);

  if (!result) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Analyzing your responses...</div>
      </div>
    );
  }

  // Use actual dimension scores from quiz results
  const dimensionScores = [
    { name: "Brand Clarity", score: result.dimensionScores.brandClarity, icon: Target, color: "bg-blue-500" },
    { name: "Visual Identity", score: result.dimensionScores.visualIdentity, icon: Eye, color: "bg-purple-500" },
    { name: "Online Presence", score: result.dimensionScores.onlinePresence, icon: TrendingUp, color: "bg-green-500" },
    { name: "Market Positioning", score: result.dimensionScores.marketPositioning, icon: Users, color: "bg-orange-500" },
    { name: "Growth Readiness", score: result.dimensionScores.growthReadiness, icon: Zap, color: "bg-pink-500" },
  ];

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFAFA] via-white to-[#F5F0F3] flex flex-col font-sans">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header with Animation */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center px-6 py-2 mb-6 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200"
            >
              <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-blue-700 text-sm font-semibold tracking-wide">Your Brand Analysis</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-[#2D1B2A] mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#2D1B2A] to-[#9D5F8F]">
              {result.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {result.description}
            </p>
          </motion.div>

          {/* Visual Dimension Scores */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-lg mb-8 border border-gray-100"
          >
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">
              Brand Health Snapshot
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {dimensionScores.map((dimension, index) => {
                const Icon = dimension.icon;
                return (
                  <motion.div
                    key={dimension.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center border-2 border-gray-200">
                      <Icon className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">{dimension.name}</h3>
                    
                    {/* Circular Progress */}
                    <div className="relative w-20 h-20 mx-auto mb-2">
                      <svg className="transform -rotate-90 w-20 h-20">
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="transparent"
                          className="text-gray-200"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="32"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="transparent"
                          strokeDasharray={`${2 * Math.PI * 32}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - dimension.score / 100) }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className={dimension.score >= 70 ? "text-green-500" : dimension.score >= 50 ? "text-amber-500" : "text-red-500"}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold text-gray-900">{dimension.score}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      {dimension.score >= 70 ? "Strong" : dimension.score >= 50 ? "Moderate" : "Needs Work"}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Collapsible Diagnostic Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-4 mb-8"
          >
            {/* Primary Bottleneck */}
            <div className="bg-white rounded-2xl border-2 border-amber-200 overflow-hidden shadow-md">
              <button
                onClick={() => toggleSection('bottleneck')}
                className="w-full p-6 flex items-center justify-between hover:bg-amber-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <Target className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">Primary Constraint</h3>
                    <p className="text-sm text-gray-600">What's holding your brand back</p>
                  </div>
                </div>
                {expandedSection === 'bottleneck' ? (
                  <ChevronUp className="w-6 h-6 text-gray-400" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                )}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'bottleneck' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-700 leading-relaxed bg-amber-50 p-4 rounded-lg border border-amber-100">
                      {result.bottleneck}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Detailed Analysis */}
            <div className="bg-white rounded-2xl border-2 border-blue-200 overflow-hidden shadow-md">
              <button
                onClick={() => toggleSection('analysis')}
                className="w-full p-6 flex items-center justify-between hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">Detailed Analysis</h3>
                    <p className="text-sm text-gray-600">Dimension-by-dimension breakdown</p>
                  </div>
                </div>
                {expandedSection === 'analysis' ? (
                  <ChevronUp className="w-6 h-6 text-gray-400" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                )}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'analysis' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-lg border border-blue-100 whitespace-pre-line">
                      {result.diagnosis}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* System Limitations */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden shadow-md">
              <button
                onClick={() => toggleSection('limitations')}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">About This Analysis</h3>
                    <p className="text-sm text-gray-600">How this was generated</p>
                  </div>
                </div>
                {expandedSection === 'limitations' ? (
                  <ChevronUp className="w-6 h-6 text-gray-400" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                )}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'limitations' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
                      This diagnostic is generated by an automated system based on your quiz responses. While directionally useful, it cannot account for business context, competitive dynamics, or internal constraints. A human-led Brand Pulse Check would validate these insights and provide actionable prioritization.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Recommended Package - Visual Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-br from-[#2D1B2A] via-[#3D2B3A] to-[#9D5F8F] text-white rounded-3xl p-8 md:p-12 relative overflow-hidden mb-8 shadow-2xl"
          >
            {/* Animated Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center px-6 py-2 mb-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <Check className="w-4 h-4 text-white mr-2" />
                  <span className="text-white/90 text-sm font-medium tracking-wide">Recommended Solution</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                  {result.recommendedPackage.name}
                </h2>
                <p className="text-white/80 max-w-2xl mx-auto text-lg">
                  Based on your responses, this solution may address your priorities
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {result.recommendedPackage.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    className="flex items-start gap-3 bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <Check className="w-5 h-5 text-[#9D5F8F] mt-0.5 shrink-0" />
                    <span className="text-white/90">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {result.recommendedPackage.priceRange && (
                <div className="text-center pt-6 border-t border-white/20">
                  <p className="text-white/60 text-sm mb-2">Estimated Investment</p>
                  <p className="text-3xl font-bold text-white mb-2">{result.recommendedPackage.priceRange}</p>
                  <p className="text-white/50 text-xs">Actual pricing depends on scope and customization</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Brand Pulse Check CTA - Prominent */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-gradient-to-br from-white to-purple-50 border-4 border-[#9D5F8F] rounded-3xl p-8 md:p-12 text-center shadow-2xl"
          >
            <div className="max-w-3xl mx-auto">
              <div className="inline-flex items-center justify-center px-6 py-2 mb-6 rounded-full bg-[#9D5F8F]/10 border border-[#9D5F8F]/30">
                <Sparkles className="w-5 h-5 text-[#9D5F8F] mr-2" />
                <span className="text-[#9D5F8F] font-semibold">Get Human Validation</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-bold text-[#2D1B2A] mb-4">
                Brand Pulse Check
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                60-minute expert session + detailed report to validate these insights and create your action plan
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Expert Session</h4>
                  <p className="text-sm text-gray-600">60-min discovery with senior strategist</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                    <Target className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Detailed Report</h4>
                  <p className="text-sm text-gray-600">Validated scores + priority action plan</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Fast Turnaround</h4>
                  <p className="text-sm text-gray-600">Report delivered in 3-5 business days</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <Link href="/contact?type=brand-pulse-check">
                  <Button size="lg" className="h-16 px-10 text-lg bg-[#2D1B2A] text-white hover:bg-black shadow-lg hover:shadow-xl transition-all">
                    Request Brand Pulse Check <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="h-16 px-10 text-lg border-2 border-gray-300 hover:border-[#9D5F8F] hover:bg-purple-50 transition-all">
                    <Mail className="mr-2 w-5 h-5" /> Contact Us
                  </Button>
                </Link>
              </div>

              <p className="text-lg font-semibold text-gray-900">
                GH₵ 1,500 ($100) • No commitment required
              </p>
            </div>
          </motion.div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
