import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Video } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

interface SplitHeroProps {
  heading?: string;
  subheading?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function SplitHero({ heading, subheading, description, ctaText, ctaLink }: SplitHeroProps = {}) {
  const [activeSide, setActiveSide] = useState<"left" | "right" | null>(null);
  
  // Fetch hero sections from CMS
  const { data: strategyHero } = trpc.heroSections.getBySlug.useQuery({ slug: 'home-strategy' });
  const { data: productionHero } = trpc.heroSections.getBySlug.useQuery({ slug: 'home-production' });

  // Default values if CMS data not available
  const strategy = {
    heading: strategyHero?.heading || "Is Your Brand Growing?",
    subheading: strategyHero?.subheading || "Strategic Planning",
    description: strategyHero?.description || "Not sure where to start? Take our 2-minute assessment to find your perfect growth path.",
    ctaText: strategyHero?.ctaText || "Take the Quiz",
    ctaLink: strategyHero?.ctaLink || "/quiz",
    backgroundImage: strategyHero?.mediaUrl || "/images/marketing-strategy.png"
  };

  const production = {
    heading: productionHero?.heading || "Book a Creative Session",
    subheading: productionHero?.subheading || "Creative Production",
    description: productionHero?.description || "Ready to shoot? Reserve our state-of-the-art studio and bring your vision to life.",
    ctaText: productionHero?.ctaText || "Explore the Hub",
    ctaLink: productionHero?.ctaLink || "/production-hub",
    backgroundImage: productionHero?.mediaUrl || "/images/production-set.png"
  };

  return (
    <section className="relative w-full h-screen flex flex-col lg:flex-row overflow-hidden bg-black">
      {/* Shared Film Grain Overlay */}
      <div className="absolute inset-0 z-30 pointer-events-none opacity-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Section A: Strategy (Left) */}
      <div 
        className={cn(
          "relative h-[50vh] lg:h-full flex items-center justify-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
          activeSide === "left" ? "lg:w-[70%]" : activeSide === "right" ? "lg:w-[30%]" : "lg:w-1/2",
          "w-full border-b lg:border-b-0 lg:border-r border-white/10"
        )}
        onMouseEnter={() => setActiveSide("left")}
        onMouseLeave={() => setActiveSide(null)}
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={strategy.backgroundImage || "/images/marketing-strategy.png"}
            alt={strategy.subheading || "Strategic Planning"}
            width="1200"
            height="1600"
            className={cn(
              "w-full h-full object-cover transition-all duration-1000",
              activeSide === "left" ? "scale-105 filter-none" : "scale-100 grayscale brightness-[0.3]"
            )}
          />
          <div className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeSide === "left" ? "bg-black/40" : "bg-black/70"
          )} />
        </div>

        {/* Content */}
        <div className="relative z-20 p-8 md:p-12 lg:p-24 flex flex-col items-start justify-center h-full w-full max-w-3xl mx-auto">
          <div className={cn(
            "mb-6 p-3 rounded-full backdrop-blur-sm border transition-all duration-500",
            activeSide === "left" ? "bg-primary/20 border-primary/30 text-[#2D1B2A]" : "bg-white/5 border-white/10 text-white/50"
          )}>
            <Lightbulb className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          
          {strategy.subheading && (
            <p className="text-sm md:text-base text-white/60 uppercase tracking-widest mb-4 font-semibold">
              {strategy.subheading}
            </p>
          )}
          
          <h2 className={cn(
            "font-display font-bold text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-[1.1] transition-all duration-500",
            activeSide === "right" && "lg:opacity-50 lg:scale-95"
          )}>
            {strategy.heading?.split(' ').slice(0, 2).join(' ')} <br />
            <span className={cn("transition-colors duration-500", activeSide === "left" ? "text-[#2D1B2A]" : "text-white")}>
              {strategy.heading?.split(' ').slice(2).join(' ')}
            </span>
          </h2>
          
          <div className={cn(
            "overflow-hidden transition-all duration-700 ease-in-out",
            activeSide === "left" ? "max-h-48 opacity-100 translate-y-0" : "max-h-0 lg:max-h-48 lg:opacity-100 opacity-0 lg:translate-y-0 translate-y-4"
          )}>
            <p className={cn("text-lg md:text-xl mb-8 max-w-md leading-relaxed transition-colors duration-500", activeSide === "left" ? "text-black font-medium" : "text-gray-300")}>
              {strategy.description}
            </p>
            <Link href={strategy.ctaLink || "/quiz"}>
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg rounded-none bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 border-0"
              >
                {strategy.ctaText || "Take the Quiz"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Section B: Production (Right) */}
      <div 
        className={cn(
          "relative h-[50vh] lg:h-full flex items-center justify-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
          activeSide === "right" ? "lg:w-[70%]" : activeSide === "left" ? "lg:w-[30%]" : "lg:w-1/2",
          "w-full"
        )}
        onMouseEnter={() => setActiveSide("right")}
        onMouseLeave={() => setActiveSide(null)}
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={production.backgroundImage || "/images/production-set.png"}
            alt={production.subheading || "Creative Production"}
            width="1200"
            height="1600"
            className={cn(
              "w-full h-full object-cover transition-all duration-1000",
              activeSide === "right" ? "scale-105 filter-none" : "scale-100 grayscale brightness-[0.3]"
            )}
          />
          <div className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeSide === "right" ? "bg-black/40" : "bg-black/70"
          )} />
        </div>

        {/* Content */}
        <div className="relative z-20 p-8 md:p-12 lg:p-24 flex flex-col items-start lg:items-end justify-center h-full w-full max-w-3xl mx-auto lg:text-right">
          <div className={cn(
            "mb-6 p-3 rounded-full backdrop-blur-sm border transition-all duration-500",
            activeSide === "right" ? "bg-white/20 border-white/30 text-white" : "bg-white/5 border-white/10 text-white/50"
          )}>
            <Video className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          
          {production.subheading && (
            <p className="text-sm md:text-base text-white/60 uppercase tracking-widest mb-4 font-semibold">
              {production.subheading}
            </p>
          )}
          
          <h2 className={cn(
            "font-display font-bold text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-[1.1] transition-all duration-500",
            activeSide === "left" && "lg:opacity-50 lg:scale-95"
          )}>
            {production.heading?.split(' ').slice(0, 2).join(' ')} <br />
            <span className={cn("transition-colors duration-500", activeSide === "right" ? "text-white/90" : "text-white")}>
              {production.heading?.split(' ').slice(2).join(' ')}
            </span>
          </h2>
          
          <div className={cn(
            "overflow-hidden transition-all duration-700 ease-in-out flex flex-col lg:items-end",
            activeSide === "right" ? "max-h-48 opacity-100 translate-y-0" : "max-h-0 lg:max-h-48 lg:opacity-100 opacity-0 lg:translate-y-0 translate-y-4"
          )}>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-md leading-relaxed">
              {production.description}
            </p>
            <Link href={production.ctaLink || "/production-hub"}>
              <Button 
                size="lg" 
                variant="outline"
                className="h-14 px-8 text-lg rounded-none border-white text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
              >
                {production.ctaText || "Explore the Hub"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Center Divider (Desktop Only) - Dynamic */}
      <div className={cn(
        "hidden lg:flex absolute top-0 bottom-0 w-[1px] bg-white/20 z-40 items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
        activeSide === "left" ? "left-[70%]" : activeSide === "right" ? "left-[30%]" : "left-1/2"
      )}>
        <div className={cn(
          "w-10 h-10 rounded-full bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 font-display font-medium text-xs tracking-widest shadow-xl transition-transform duration-500",
          activeSide && "scale-0 opacity-0"
        )}>
          OR
        </div>
      </div>
    </section>
  );
}
