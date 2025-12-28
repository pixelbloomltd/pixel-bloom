import { ArrowUpRight, Camera, Megaphone, Monitor, PenTool } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Production",
    description: "High-end commercial video production, photography, and post-production services that tell your brand's story with cinematic quality.",
    icon: Camera,
    image: "/images/production-set.png"
  },
  {
    title: "Marketing",
    description: "Data-driven digital marketing strategies, social media management, and paid advertising campaigns to grow your audience.",
    icon: Megaphone,
    image: "/images/marketing-strategy.png"
  },
  {
    title: "Creative Strategy",
    description: "Brand identity development, creative direction, and campaign planning that positions your brand outside the box.",
    icon: PenTool,
    image: "/images/creative-team.png"
  },
  {
    title: "Digital Experience",
    description: "Web design, development, and interactive experiences that convert visitors into loyal customers.",
    icon: Monitor,
    image: "/images/hero-cinematic.png"
  }
];

export default function Services() {
  return (
    <section className="py-16 md:py-32 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tighter mb-4 md:mb-6">
              Our Expertise
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We bridge the gap between creative production and strategic marketing, delivering comprehensive solutions for modern brands.
            </p>
          </div>
          <a href="/services" className="group flex items-center gap-2 text-base md:text-lg font-medium hover:text-primary transition-colors pb-2 border-b border-border hover:border-primary min-h-[48px] flex items-center">
            View All Services
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden border-none rounded-none bg-secondary/30 hover:bg-secondary/50 transition-colors duration-500 h-[350px] md:h-[400px]"
            >
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <img 
                  src={service.image} 
                  alt={service.title}
                  width="800"
                  height="600"
                  className="w-full h-full object-cover grayscale mix-blend-overlay opacity-30"
                />
              </div>
              
              <CardHeader className="relative z-10 h-full flex flex-col justify-between p-10">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>
                
                <div>
                  <CardTitle className="font-display text-3xl mb-4 group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </CardTitle>
                  <CardContent className="p-0 text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {service.description}
                  </CardContent>
                </div>
                
                <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
