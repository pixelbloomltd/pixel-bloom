import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorkComponent from "@/components/Work";
import { useEffect } from "react";

export default function WorkPage() {
  useEffect(() => {
    document.title = "Our Work | Pixel Bloom";
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navigation />
      <main className="flex-grow pt-32">
        <div className="container px-4 md:px-8 mb-12">
          <h1 className="font-display font-bold text-4xl md:text-7xl mb-6">Selected Works</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed">
            A showcase of our finest productions and campaigns. From high-energy commercials to immersive brand experiences.
          </p>
        </div>
        {/* Reusing the existing Work component but we might want to customize it or pass props later */}
        <WorkComponent />
      </main>
      <Footer />
    </div>
  );
}
