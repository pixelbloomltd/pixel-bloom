import { Question, QuizResult } from "../context/QuizContext";

export const quizQuestions: Record<string, Question> = {
  q1: {
    id: "q1",
    text: "What is your primary goal right now?",
    subtitle: "Select the one that fits best.",
    options: [
      { id: "o1_1", text: "Brand Awareness", value: "awareness", nextQuestionId: "q2_awareness" },
      { id: "o1_2", text: "Lead Generation", value: "leads", nextQuestionId: "q2_leads" },
      { id: "o1_3", text: "Rebranding", value: "rebrand", nextQuestionId: "q2_rebrand" },
      { id: "o1_4", text: "Content Production", value: "content", nextQuestionId: "q2_content" },
    ],
  },
  // Branch: Awareness
  q2_awareness: {
    id: "q2_awareness",
    text: "Who is your target audience?",
    options: [
      { id: "o2a_1", text: "B2B Professionals", value: "b2b", nextQuestionId: "q3_budget" },
      { id: "o2a_2", text: "Gen Z / Millennials", value: "genz", nextQuestionId: "q3_budget" },
      { id: "o2a_3", text: "Luxury Consumers", value: "luxury", nextQuestionId: "q3_budget" },
    ],
  },
  // Branch: Leads
  q2_leads: {
    id: "q2_leads",
    text: "What is your current biggest bottleneck?",
    options: [
      { id: "o2l_1", text: "Low Traffic", value: "traffic", nextQuestionId: "q3_budget" },
      { id: "o2l_2", text: "Low Conversion Rate", value: "conversion", nextQuestionId: "q3_budget" },
      { id: "o2l_3", text: "Poor Lead Quality", value: "quality", nextQuestionId: "q3_budget" },
    ],
  },
  // Branch: Rebrand
  q2_rebrand: {
    id: "q2_rebrand",
    text: "Why are you rebranding?",
    options: [
      { id: "o2r_1", text: "Outdated Visuals", value: "visuals", nextQuestionId: "q3_budget" },
      { id: "o2r_2", text: "New Market Positioning", value: "positioning", nextQuestionId: "q3_budget" },
      { id: "o2r_3", text: "Merger / Acquisition", value: "merger", nextQuestionId: "q3_budget" },
    ],
  },
  // Branch: Content
  q2_content: {
    id: "q2_content",
    text: "What type of content do you need?",
    options: [
      { id: "o2c_1", text: "Social Media Video", value: "social", nextQuestionId: "q3_budget" },
      { id: "o2c_2", text: "Commercial / Ad", value: "commercial", nextQuestionId: "q3_budget" },
      { id: "o2c_3", text: "Corporate / Explainer", value: "corporate", nextQuestionId: "q3_budget" },
    ],
  },
  // Convergence: Budget
  q3_budget: {
    id: "q3_budget",
    text: "What is your estimated budget?",
    options: [
      { id: "o3_1", text: "Under GH₵ 75k ($5k)", value: "low", nextQuestionId: undefined }, // End of quiz
      { id: "o3_2", text: "GH₵ 75k - 300k ($5k - $20k)", value: "medium", nextQuestionId: undefined },
      { id: "o3_3", text: "GH₵ 300k+ ($20k+)", value: "high", nextQuestionId: undefined },
    ],
  },
};

export const getResult = (answers: Record<string, string>): QuizResult => {
  // Simple logic to determine result based on primary goal (q1)
  const goal = answers["q1"];
  
  if (goal === "awareness") {
    return {
      id: "r_awareness",
      title: "The Visibility Booster",
      description: "You need a high-impact campaign focused on reach and impressions. We recommend a mix of viral social content and targeted display ads.",
      diagnosis: "Your brand has a strong foundation but lacks the necessary volume of impressions to stay top-of-mind. You are likely missing out on potential market share simply because your audience doesn't see you enough.",
      bottleneck: "Limited reach and low frequency of brand touchpoints.",
      recommendedPackage: {
        name: "Brand Velocity Package",
        features: [
          "Social Media Strategy & Management",
          "Influencer Partnership Campaign",
          "Programmatic Display Ads",
          "Monthly Performance Reporting"
        ],
        priceRange: "GH₵ 75k - 150k / month ($5k - $10k)"
      },
      ctaText: "Start Your Campaign",
      ctaLink: "/contact?type=awareness",
    };
  }
  
  if (goal === "leads") {
    return {
      id: "r_leads",
      title: "The Conversion Engine",
      description: "Traffic is good, but customers are better. We suggest a funnel optimization strategy paired with high-intent lead magnets.",
      diagnosis: "You have interest, but it's not translating into revenue efficiently. Your funnel likely has leaks where potential high-value clients are dropping off.",
      bottleneck: "Friction in the conversion path and lack of nurturing.",
      recommendedPackage: {
        name: "Growth & Acquisition System",
        features: [
          "Landing Page Optimization",
          "Email Automation Sequences",
          "PPC / Paid Search Management",
          "CRM Integration Setup"
        ],
        priceRange: "GH₵ 120k - 225k / month ($8k - $15k)"
      },
      ctaText: "Optimize Your Funnel",
      ctaLink: "/contact?type=leads",
    };
  }

  if (goal === "rebrand") {
    return {
      id: "r_rebrand",
      title: "The Brand Evolution",
      description: "It's time to redefine who you are. Our strategy involves a deep-dive brand audit followed by a comprehensive visual identity overhaul.",
      diagnosis: "Your current visual identity no longer reflects the quality or scale of your business. This disconnect is likely confusing potential clients and lowering your perceived value.",
      bottleneck: "Inconsistent or outdated brand messaging and visuals.",
      recommendedPackage: {
        name: "Identity Overhaul Suite",
        features: [
          "Comprehensive Brand Audit",
          "Logo & Visual Identity System",
          "Brand Guidelines & Voice",
          "Website Redesign & Development"
        ],
        priceRange: "GH₵ 225k - 450k (Project based) ($15k - $30k)"
      },
      ctaText: "Evolve Your Brand",
      ctaLink: "/contact?type=rebrand",
    };
  }

  if (goal === "content") {
    return {
      id: "r_content",
      title: "The Content Factory",
      description: "Consistency is key. We recommend a monthly production retainer to keep your channels fed with high-quality, engaging video assets.",
      diagnosis: "You know content is king, but production is sporadic or lower quality than your competitors. You need a reliable pipeline of assets to maintain relevance.",
      bottleneck: "Lack of consistent, high-quality content production resources.",
      recommendedPackage: {
        name: "Studio Production Retainer",
        features: [
          "Monthly Studio Shoot Days",
          "Post-Production & Editing",
          "Social Media Shorts & Reels",
          "Product Photography"
        ],
        priceRange: "GH₵ 60k - 180k / month ($4k - $12k)"
      },
      ctaText: "Book Production",
      ctaLink: "/production-hub",
    };
  }

  // Fallback
  return {
    id: "r_general",
    title: "The Growth Catalyst",
    description: "Let's build a custom strategy tailored to your unique needs.",
    diagnosis: "Your needs are unique and require a bespoke approach. We see potential for growth but need to dive deeper to identify the specific levers to pull.",
    bottleneck: "Unclear strategic direction or multiple compounding factors.",
    recommendedPackage: {
      name: "Custom Strategy Session",
      features: [
        "Deep-Dive Business Analysis",
        "Competitor Landscape Review",
        "Custom Roadmap Development",
        "Executive Consultation"
      ],
      priceRange: "Custom Quote"
    },
    ctaText: "Get in Touch",
    ctaLink: "/contact",
  };
};
