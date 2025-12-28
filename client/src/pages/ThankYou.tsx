import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      <Navigation />
      
      <main className="flex-grow flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#2D1B2A] text-white shadow-xl"
          >
            <Check className="w-10 h-10" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl font-display font-bold text-[#2D1B2A] mb-6"
          >
            Request Received!
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl text-gray-600 mb-10 leading-relaxed"
          >
            Thanks for reaching out. We've received your strategy session request and will be in touch shortly to confirm the details.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/">
              <Button size="lg" className="h-14 px-8 text-lg bg-[#2D1B2A] text-white hover:bg-black transition-colors">
                <Home className="mr-2 w-5 h-5" /> Back to Home
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-gray-300 hover:bg-gray-50">
                Read Our Blog <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
