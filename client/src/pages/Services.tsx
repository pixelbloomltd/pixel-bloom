import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2, Camera, Video, Megaphone, Monitor, MessageSquare, Sparkles, ChevronDown, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";

// Comprehensive service offerings
const services = [
  {
    id: "photography",
    title: "Photography",
    subtitle: "Capturing Moments That Matter",
    description: "Professional photography services that tell your brand's visual story with clarity and impact.",
    icon: Camera,
    color: "from-purple-500 to-pink-500",
    features: [
      "Product Photography",
      "Brand Photography",
      "Portrait & Headshots",
      "Event Coverage",
      "Commercial Photography",
      "Food & Lifestyle"
    ],
    image: "/images/photography-service.jpg",
    details: "Our photography services combine technical excellence with creative vision. We understand that every image should serve your brand's story and connect with your audience emotionally.",
    linkTo: "/production-hub",
    linkText: "Explore Production Hub"
  },
  {
    id: "videography",
    title: "Video Production",
    subtitle: "Stories That Move People",
    description: "From concept to final cut, we create video content that captivates and converts.",
    icon: Video,
    color: "from-blue-500 to-cyan-500",
    features: [
      "Commercial Videos",
      "Brand Films",
      "Social Media Content",
      "Documentaries",
      "Event Videos",
      "Animation & Motion Graphics"
    ],
    image: "/images/video-production-service.jpg",
    details: "Whether it's a 15-second social clip or a 5-minute brand film, we bring world-class production standards to every project. Our team handles everything from scripting to post-production.",
    linkTo: "/production-hub",
    linkText: "Explore Production Hub"
  },
  {
    id: "music-production",
    title: "Music Production",
    subtitle: "Sound That Resonates",
    description: "Original music, sound design, and audio production that elevates your brand's sonic identity.",
    icon: Music,
    color: "from-indigo-500 to-purple-500",
    features: [
      "Original Music Composition",
      "Jingles & Brand Anthems",
      "Voiceover Recording",
      "Sound Design",
      "Audio Mixing & Mastering",
      "Podcast Production"
    ],
    image: "/images/music-production-service.jpg",
    details: "From catchy jingles to full brand anthems, we create audio experiences that stick. Our state-of-the-art studio and talented producers bring your sonic vision to life.",
    linkTo: "/production-hub",
    linkText: "Explore Production Hub"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Data-Driven Growth",
    description: "Strategic campaigns designed to grow your audience, build engagement, and drive conversions.",
    icon: Megaphone,
    color: "from-orange-500 to-red-500",
    features: [
      "Social Media Management",
      "Content Strategy & Creation",
      "Paid Advertising (Meta, Google)",
      "SEO Optimization",
      "Email Marketing",
      "Analytics & Reporting"
    ],
    image: "/images/digital-marketing-service.jpg",
    details: "We don't just post content—we build communities. Our mobile-first strategies are optimized for African audiences and backed by data insights that drive real business results.",
    linkTo: "/contact",
    linkText: "Request Quote"
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    subtitle: "Built on the BLOOM Framework",
    description: "Using our proprietary storytelling system to create brands that don't compete—they get chosen.",
    icon: Sparkles,
    color: "from-purple-500 to-indigo-500",
    features: [
      "BLOOM Framework Application",
      "Brand Positioning",
      "Visual Identity & Logo Design",
      "Brand Guidelines",
      "Messaging & Voice",
      "Market Research"
    ],
    image: "/images/bloom-framework.png",
    details: "Our BLOOM Framework (Break the Pattern, Locate the Pain, Offer Reframing, Optimize Identity, Move to Action) transforms how your audience perceives and engages with your brand.",
    linkTo: "/contact",
    linkText: "Request Quote"
  },
  {
    id: "web-digital",
    title: "Web & Digital",
    subtitle: "Experiences That Convert",
    description: "Beautiful, functional websites and digital experiences that work as hard as you do.",
    icon: Monitor,
    color: "from-green-500 to-teal-500",
    features: [
      "Website Design & Development",
      "E-commerce Solutions",
      "Landing Pages",
      "Web Applications",
      "Mobile Responsive Design",
      "Website Maintenance"
    ],
    image: "/images/web-digital-service.jpg",
    details: "We build websites that look stunning and perform brilliantly. Every site is mobile-first, fast-loading, and optimized for conversions with clear calls-to-action.",
    linkTo: "/contact",
    linkText: "Request Quote"
  },
  {
    id: "content-creation",
    title: "Content Creation",
    subtitle: "Consistent, Quality Content",
    description: "Regular content that keeps your brand top-of-mind and your audience engaged.",
    icon: MessageSquare,
    color: "from-pink-500 to-rose-500",
    features: [
      "Social Media Content",
      "Blog Writing",
      "Copywriting",
      "Email Newsletters",
      "Video Scripts",
      "Content Calendars"
    ],
    image: "/images/content-creation-service.jpg",
    details: "Consistency is key to building brand presence. We create content that aligns with your brand voice, engages your audience, and drives action—delivered on schedule, every time.",
    linkTo: "/contact",
    linkText: "Request Quote"
  }
];

export default function ServicesPage() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container px-4 md:px-8 mb-20 md:mb-32"
        >
          <div className="max-w-4xl">
            <h1 className="font-display font-bold text-5xl md:text-8xl mb-8 leading-[0.9]">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
              Full-spectrum creative services designed to help your brand bloom. From strategy to execution, we've got you covered.
            </p>
            <div className="h-1 w-32 bg-primary"></div>
          </div>
        </motion.section>

        {/* Services Grid */}
        <section className="container px-4 md:px-8 mb-32">
          <div className="flex flex-col gap-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-start`}>
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative">
                    <div className={`absolute -inset-4 bg-gradient-to-r ${service.color} rounded-lg blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700`}></div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary/20">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Floating Badge */}
                      <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                        <service.icon className={`w-5 h-5 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`} />
                        <span className="font-semibold text-sm">{service.title}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Service {String(index + 1).padStart(2, '0')}</span>
                      <div className="h-px flex-grow bg-border"></div>
                    </div>
                    
                    <h2 className="font-display font-bold text-4xl md:text-5xl mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-lg font-medium text-primary mb-4">{service.subtitle}</p>
                    <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Expandable Details */}
                    <div className="mb-6">
                      <button
                        onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                        className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                      >
                        {expandedService === service.id ? 'Show Less' : 'Learn More'}
                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedService === service.id ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {expandedService === service.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 p-4 bg-secondary/20 rounded-lg"
                        >
                          <p className="text-sm text-muted-foreground leading-relaxed">{service.details}</p>
                        </motion.div>
                      )}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Link href={service.linkTo}>
                        <Button size="lg" className="group">
                          {service.linkText}
                          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                      <Link href="/work">
                        <Button variant="outline" size="lg">
                          View Examples
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BLOOM Framework Highlight */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary/10 via-secondary/10 to-background py-24 md:py-32 mb-32"
        >
          <div className="container px-4 md:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary">Our Proprietary Method</span>
              </div>
              
              <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
                The BLOOM Framework
              </h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                Every strategy project includes our proven storytelling system that turns attention into belief, and belief into action.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/strategy">
                  <Button size="lg" className="text-lg">
                    Learn About BLOOM
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="text-lg">
                    Apply It To Your Brand
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Process Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container px-4 md:px-8 mb-32"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-12 text-center">
              How We <span className="text-primary">Work</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Discovery", desc: "We start with a conversation to understand your goals, challenges, and vision." },
                { step: "02", title: "Strategy", desc: "We develop a custom approach tailored to your brand and objectives." },
                { step: "03", title: "Execution", desc: "We bring the plan to life with world-class creative and strategic execution." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Final CTA */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-foreground text-background py-24 md:py-32"
        >
          <div className="container px-4 md:px-8 text-center">
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-6 max-w-3xl mx-auto">
              Ready to Transform Your Brand?
            </h2>
            <p className="text-xl text-background/80 mb-10 max-w-2xl mx-auto">
              Let's have a conversation about your goals. No obligation—just insights and ideas.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 h-auto">
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  );
}
