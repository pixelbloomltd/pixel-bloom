import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import { productionServices, ProductionPackage } from "@/lib/productionData";

export default function ServiceDetail() {
  const [match, params] = useRoute("/production-hub/:service");
  const serviceId = params?.service || "photography";
  const service = productionServices[serviceId];
  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<ProductionPackage | null>(null);

  if (!service) return null;

  const Icon = service.icon;

  const handleBookNow = (pkg: ProductionPackage) => {
    setSelectedPackage(pkg);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={service.heroImage} 
              alt={service.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          </div>
          
          <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center text-white">
            <Link href="/production-hub">
              <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 w-fit mb-8 pl-0">
                <ArrowLeft className="mr-2 w-4 h-4" /> Back to Hub
              </Button>
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className={`w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 border border-white/20`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
                {service.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">
                {service.description}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20">
          
          {/* Process Section */}
          <div className="mb-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2D1B2A] mb-4">Our Process</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From concept to final delivery, we handle every step with precision and creativity.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden"
                >
                  <div className="absolute -right-4 -top-4 text-9xl font-bold text-gray-50 opacity-50 select-none">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#2D1B2A] mb-3 relative z-10">{step.title}</h3>
                  <p className="text-gray-600 relative z-10">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Packages Section */}
          <div className="mb-32" id="packages">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2D1B2A] mb-4">Production Packages</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Transparent pricing for projects of any scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.packages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-8 rounded-3xl border ${
                    pkg.recommended 
                      ? "border-[#2D1B2A] bg-[#2D1B2A] text-white shadow-xl scale-105 z-10" 
                      : "border-gray-200 bg-white text-gray-900"
                  } flex flex-col`}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white text-[#2D1B2A] px-4 py-1 rounded-full text-sm font-bold shadow-md flex items-center">
                      <Star className="w-3 h-3 mr-1 fill-current" /> Most Popular
                    </div>
                  )}
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold">{pkg.currency}{pkg.price}</span>
                      <span className={`ml-2 text-sm ${pkg.recommended ? "text-white/60" : "text-gray-500"}`}>
                        / {pkg.duration}
                      </span>
                    </div>
                    <p className={`mt-4 text-sm ${pkg.recommended ? "text-white/80" : "text-gray-600"}`}>
                      {pkg.description}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <Check className={`w-5 h-5 mr-3 flex-shrink-0 ${pkg.recommended ? "text-green-400" : "text-green-600"}`} />
                        <span className={pkg.recommended ? "text-white/90" : "text-gray-700"}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    onClick={() => handleBookNow(pkg)}
                    className={`w-full h-12 text-lg font-medium ${
                      pkg.recommended 
                        ? "bg-white text-[#2D1B2A] hover:bg-gray-100" 
                        : "bg-[#2D1B2A] text-white hover:bg-black"
                    }`}
                  >
                    Book Now
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Portfolio Gallery */}
          <div>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2D1B2A] mb-4">Featured Work</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A selection of our recent projects in {service.title.toLowerCase()}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.gallery.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
                >
                  <img 
                    src={image} 
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </main>
      
      <Footer />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        selectedPackage={selectedPackage} 
      />
    </div>
  );
}
