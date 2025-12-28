import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Strategy() {
  useEffect(() => {
    document.title = "BLOOM Framework | Pixel Bloom";
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const bloomSteps = [
    {
      letter: "B",
      title: "Break the Pattern",
      description: "We earn attention by disrupting familiar narratives and challenging assumptions.",
      color: "from-purple-400 to-purple-600"
    },
    {
      letter: "L",
      title: "Locate the Pain",
      description: "We uncover and articulate the deeper tension your audience already feels.",
      color: "from-purple-500 to-purple-700"
    },
    {
      letter: "O",
      title: "Offer Reframing",
      description: "We reposition your brand by shifting how the problem—and its solution—is understood.",
      color: "from-purple-600 to-purple-800"
    },
    {
      letter: "O",
      title: "Optimize Identity",
      description: "We align your message with the identity your audience aspires to step into.",
      color: "from-purple-500 to-purple-700"
    },
    {
      letter: "M",
      title: "Move to Action",
      description: "We guide commitment through clarity, not pressure.",
      color: "from-purple-400 to-purple-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <motion.section 
          className="container px-4 md:px-8 mb-16 md:mb-24"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          <div className="max-w-5xl mx-auto">
            <motion.div 
              className="text-center mb-12"
              variants={fadeInUp}
            >
              <p className="text-sm md:text-base font-semibold text-primary uppercase tracking-wider mb-4">
                OUR METHOD
              </p>
              <h1 className="font-display font-bold text-4xl md:text-7xl mb-8 leading-tight text-foreground">
                Our Method Is Built on One Thing:{" "}
                <span className="text-primary">Storytelling That Moves People</span>
              </h1>
            </motion.div>

            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-center mb-12"
              variants={fadeInUp}
            >
              At Pixel Bloom, we don't guess. We follow a structured storytelling system designed to turn attention into belief—and belief into action.
            </motion.p>

            <motion.div 
              className="max-w-4xl mx-auto space-y-6 text-center"
              variants={fadeInUp}
            >
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                Every successful brand shares one advantage: <strong>clarity of story</strong>.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                Not louder marketing. Not more content. Clear, intentional messaging that aligns perception, emotion, and identity.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                That's why we work with our proprietary <strong className="text-primary">BLOOM Framework</strong>—a storytelling system we apply across brand strategy, campaigns, and content to help brands grow with purpose.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* BLOOM Framework Visual */}
        <motion.section 
          className="container px-4 md:px-8 mb-20 md:mb-32"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 blur-3xl rounded-full"></div>
              <motion.img 
                src="/images/bloom-framework.png" 
                alt="BLOOM Framework - Pixel Bloom's Storytelling System" 
                className="relative w-full h-auto rounded-2xl"
                width="1080"
                height="1080"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </motion.section>

        {/* The BLOOM Framework Breakdown */}
        <section className="bg-gradient-to-br from-secondary/30 to-secondary/10 py-24 md:py-32 mb-20">
          <div className="container px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
              <motion.h2 
                className="font-display font-bold text-4xl md:text-5xl mb-16 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                The <span className="text-primary">BLOOM Framework</span>
              </motion.h2>
              
              <motion.div 
                className="space-y-8"
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerChildren}
              >
                {bloomSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    className="group bg-background/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl shadow-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
                    variants={fadeInUp}
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex items-start gap-6">
                      <motion.div 
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <span className="text-3xl font-bold text-white">{step.letter}</span>
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-2xl md:text-3xl mb-4 group-hover:text-primary transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <motion.section 
          className="container px-4 md:px-8 mb-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.p 
              className="text-2xl md:text-4xl font-display font-bold text-foreground mb-12 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              This is how brands stop competing—and start being chosen.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/contact">
                <Button size="lg" className="group text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  Apply the BLOOM Framework to Your Brand
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  );
}
