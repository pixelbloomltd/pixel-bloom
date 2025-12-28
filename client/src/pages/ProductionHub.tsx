import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Music, Camera, Video, CheckCircle2, Sparkles, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";

// Service data structure
const musicServices = [
  {
    id: "music-studio-rental",
    title: "Dolby Atmos Music Studio Rental",
    description: "For recording, mixing, mastering & immersive audio production",
    features: [
      "Dolby Atmos–configured environment",
      "Professional monitoring & acoustic treatment"
    ],
    price: "GHS 1,200",
    unit: "per hour",
    isStudioRental: true,
    popular: false
  },
  {
    id: "recording-session",
    title: "Recording Session (Engineer Included)",
    description: "Vocal or instrument recording",
    features: [
      "Professional engineer included",
      "Dolby Atmos–ready capture"
    ],
    price: "GHS 1,500",
    unit: "per hour",
    popular: true
  },
  {
    id: "mixing-mastering",
    title: "Mixing & Mastering",
    description: "Dolby Atmos / Stereo",
    features: [
      "Industry-standard delivery",
      "Both Atmos and Stereo formats available"
    ],
    price: "GHS 1,800",
    unit: "per track",
    popular: true
  },
  {
    id: "jingles-brand-audio",
    title: "Jingles & Brand Audio Production",
    description: "Ads, radio, brand sound identity",
    features: [
      "Custom composition + production",
      "Full commercial rights"
    ],
    price: "From GHS 3,500",
    unit: "",
    popular: true
  },
  {
    id: "voiceover",
    title: "Voice-Over Recording",
    description: "Commercials, narration, brand videos",
    features: [
      "Professional voice talent available",
      "Studio-quality recording"
    ],
    price: "GHS 800",
    unit: "per session",
    popular: false
  },
  {
    id: "custom-music",
    title: "Custom Music Order",
    description: "Have a unique project? Let's discuss your custom needs",
    features: [
      "Tailored to your requirements",
      "Flexible pricing and packages"
    ],
    price: "Contact Us",
    unit: "",
    isCustom: true,
    popular: false
  }
];

const photographyServices = [
  {
    id: "photo-studio-rental",
    title: "Photography Studio Rental",
    description: "Professional studio space for your shoots",
    features: [
      "Professional lighting setup",
      "Backdrops available"
    ],
    price: "GHS 300",
    unit: "per hour",
    isStudioRental: true,
    popular: false
  },
  {
    id: "brand-personal-shoot",
    title: "Brand / Personal Branding Shoot",
    description: "Studio or location shoot",
    features: [
      "10 edited images",
      "Studio or location options"
    ],
    price: "GHS 2,000",
    unit: "",
    popular: true
  },
  {
    id: "product-photography",
    title: "Product Photography",
    description: "Professional product shots",
    features: [
      "Up to 8 products",
      "Clean or styled shots"
    ],
    price: "GHS 2,500",
    unit: "",
    popular: true
  },
  {
    id: "corporate-portraits",
    title: "Corporate / Business Portraits",
    description: "Professional headshots and team photos",
    features: [
      "1–5 people",
      "3 edits per person"
    ],
    price: "GHS 1,500",
    unit: "",
    popular: false
  },
  {
    id: "fashion-editorial",
    title: "Fashion / Editorial Shoot",
    description: "Creative fashion photography",
    features: [
      "Creative direction included",
      "Professional styling guidance"
    ],
    price: "GHS 3,000",
    unit: "",
    popular: false
  },
  {
    id: "event-photography",
    title: "Event Photography",
    description: "Capture your special moments",
    features: [
      "2–4 hours coverage",
      "Edited gallery delivery"
    ],
    price: "From GHS 2,500",
    unit: "",
    popular: true
  },
  {
    id: "custom-photography",
    title: "Custom Photography Order",
    description: "Have a unique project? Let's discuss your custom needs",
    features: [
      "Tailored to your requirements",
      "Flexible pricing and packages"
    ],
    price: "Contact Us",
    unit: "",
    isCustom: true,
    popular: false
  }
];

const videoServices = [
  {
    id: "video-studio-rental",
    title: "Video Studio Rental",
    description: "Fully equipped video production space",
    features: [
      "Lighting setup",
      "Backdrop & basic grip"
    ],
    price: "GHS 500",
    unit: "per hour",
    isStudioRental: true,
    popular: false
  },
  {
    id: "brand-story-video",
    title: "Brand Story Video",
    description: "60–90 seconds professional brand video",
    features: [
      "Concept, filming & editing",
      "Professional storytelling"
    ],
    price: "GHS 4,500",
    unit: "",
    popular: true
  },
  {
    id: "social-media-reels",
    title: "Social Media Reels Package",
    description: "3 reels (30–45 sec each)",
    features: [
      "Platform-optimized content",
      "Additional reel: GHS 800"
    ],
    price: "GHS 2,500",
    unit: "",
    popular: true
  },
  {
    id: "product-commercial",
    title: "Product Commercial Video",
    description: "Studio or lifestyle shoot",
    features: [
      "Professional production",
      "Fully edited delivery"
    ],
    price: "GHS 3,500",
    unit: "",
    popular: false
  },
  {
    id: "music-video",
    title: "Music Video Production",
    description: "Full music video production",
    features: [
      "Single location, full production",
      "Creative direction included"
    ],
    price: "From GHS 6,500",
    unit: "",
    popular: true
  },
  {
    id: "event-video",
    title: "Event Video Coverage",
    description: "Professional event documentation",
    features: [
      "Highlight recap (2–3 min)",
      "Full coverage available"
    ],
    price: "From GHS 3,500",
    unit: "",
    popular: false
  },
  {
    id: "custom-video",
    title: "Custom Video Order",
    description: "Have a unique project? Let's discuss your custom needs",
    features: [
      "Tailored to your requirements",
      "Flexible pricing and packages"
    ],
    price: "Contact Us",
    unit: "",
    isCustom: true,
    popular: false
  }
];

const addOns = [
  { id: "extra-photo", title: "Extra edited photo", price: "GHS 120", unit: "per image" },
  { id: "extra-filming", title: "Additional filming hour", price: "GHS 900", unit: "" },
  { id: "creative-direction", title: "Creative direction & concept development", price: "From GHS 1,200", unit: "" },
  { id: "location-scouting", title: "Location scouting & logistics", price: "From GHS 800", unit: "" }
];

interface ServiceCardProps {
  service: typeof musicServices[0];
  category: string;
}

function ServiceCard({ service, category }: ServiceCardProps) {
  const isCustom = (service as any).isCustom;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
        {service.popular && (
          <div className="absolute top-4 right-4 z-10">
            <Badge className="bg-primary text-primary-foreground">Most Booked</Badge>
          </div>
        )}
        {service.isStudioRental && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="outline" className="bg-background/95 backdrop-blur-sm">Studio Rental</Badge>
          </div>
        )}
        {isCustom && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">Custom</Badge>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <CardHeader className="relative">
          <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
          <CardDescription className="text-base">{service.description}</CardDescription>
        </CardHeader>
        
        <CardContent className="relative space-y-4">
          <div className="space-y-2">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="pt-4 border-t">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">{service.price}</span>
              {service.unit && <span className="text-sm text-muted-foreground">{service.unit}</span>}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="relative">
          {isCustom ? (
            <Link href="/contact" className="w-full">
              <Button className="w-full group" variant="outline">
                Contact Us
                <Calendar className="ml-2 w-4 h-4 transition-transform group-hover:scale-110" />
              </Button>
            </Link>
          ) : (
            <Link href={`/booking?service=${service.id}&category=${category}`} className="w-full">
              <Button className="w-full group">
                Book Now
                <Calendar className="ml-2 w-4 h-4 transition-transform group-hover:scale-110" />
              </Button>
            </Link>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function ProductionHub() {
  const [activeTab, setActiveTab] = useState("photography");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container px-4 md:px-8 mb-20"
        >
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Dolby Atmos–Enabled Studio</span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-8xl mb-8 leading-[0.9]">
              Production <span className="text-primary">Hub</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
              World-class production facilities and services. From music recording to video production, we bring your creative vision to life.
            </p>
            <div className="h-1 w-32 bg-primary"></div>
          </div>
        </motion.section>

        {/* Services Tabs */}
        <section className="container px-4 md:px-8 mb-32">
          <Tabs defaultValue="photography" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12 h-auto p-1">
              <TabsTrigger value="photography" className="flex items-center gap-2 py-3">
                <Camera className="w-4 h-4" />
                <span className="hidden sm:inline">Photography</span>
                <span className="sm:hidden">Photo</span>
              </TabsTrigger>
              <TabsTrigger value="video" className="flex items-center gap-2 py-3">
                <Video className="w-4 h-4" />
                <span className="hidden sm:inline">Video Production</span>
                <span className="sm:hidden">Video</span>
              </TabsTrigger>
              <TabsTrigger value="music" className="flex items-center gap-2 py-3">
                <Music className="w-4 h-4" />
                <span className="hidden sm:inline">Music & Audio</span>
                <span className="sm:hidden">Music</span>
              </TabsTrigger>
            </TabsList>

            {/* Music & Audio Tab */}
            <TabsContent value="music" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
                  🎶 Music & Audio Production
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  State-of-the-art Dolby Atmos studio for immersive audio experiences
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {musicServices.map((service) => (
                  <ServiceCard key={service.id} service={service} category="music" />
                ))}
              </div>
            </TabsContent>

            {/* Photography Tab */}
            <TabsContent value="photography" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
                  📸 Photography Services
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Professional photography for brands, products, and events
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photographyServices.map((service) => (
                  <ServiceCard key={service.id} service={service} category="photography" />
                ))}
              </div>
            </TabsContent>

            {/* Video Production Tab */}
            <TabsContent value="video" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
                  🎥 Video Production Services
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Cinematic storytelling for brands and creators
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videoServices.map((service) => (
                  <ServiceCard key={service.id} service={service} category="video" />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Add-Ons Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary/20 py-24 mb-32"
        >
          <div className="container px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 text-center">
                Optional <span className="text-primary">Add-Ons</span>
              </h2>
              <p className="text-center text-muted-foreground mb-12">
                Enhance your booking with these additional services
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addOns.map((addon) => (
                  <Card key={addon.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6 flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold mb-1">{addon.title}</h3>
                        <p className="text-sm text-muted-foreground">{addon.unit}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{addon.price}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container px-4 md:px-8 mb-32"
        >
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-background rounded-2xl p-12 md:p-16 text-center">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
              Need a Custom Package?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Have a unique project in mind? Let's discuss a tailored solution that fits your needs and budget.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="text-lg">
                  Contact Us
                </Button>
              </Link>
              <Link href="/work">
                <Button size="lg" variant="outline" className="text-lg">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  );
}
