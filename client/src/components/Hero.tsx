import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-cinematic.png"
          alt="Cinematic Abstract Background"
          width="1920"
          height="1080"
          className="w-full h-full object-cover animate-[ken-burns_20s_ease-in-out_infinite_alternate] scale-110"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
      </div>

      <div className="container relative z-10 pt-32 md:pt-48 lg:pt-64 px-4 md:px-8">
        <div className="max-w-4xl space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-forwards">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/90 text-xs md:text-sm font-medium tracking-wide overflow-hidden max-w-full">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary animate-pulse shrink-0" />
            <span className="animate-[typewriter_3s_steps(30)_1s_forwards] overflow-hidden whitespace-nowrap border-r-2 border-primary/0 w-0 truncate">
              Redefining Creative Production
            </span>
          </div>
          
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter text-white leading-[1.1] break-words">
            We Create <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              Outside the Box.
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-2xl text-white/80 max-w-2xl font-light leading-relaxed">
            Pixel Bloom is a 360 marketing and production company blending cinematic storytelling with strategic digital growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
            <Button 
              size="lg" 
              className="rounded-none h-12 md:h-14 px-6 md:px-8 text-base md:text-lg font-display font-semibold bg-white text-black hover:bg-white/90 hover:scale-105 transition-all duration-300 w-full sm:w-auto min-h-[48px]"
            >
              View Our Work
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-none h-12 md:h-14 px-6 md:px-8 text-base md:text-lg font-display font-semibold border-white/30 text-white hover:bg-white/10 hover:border-white backdrop-blur-sm transition-all duration-300 w-full sm:w-auto min-h-[48px]"
            >
              <Play className="mr-2 w-4 h-4 md:w-5 md:h-5 fill-current" />
              Showreel
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
