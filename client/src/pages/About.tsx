import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { Linkedin, Instagram, Twitter, Sparkles, Target, Eye, Lightbulb, Users, Zap, Heart } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";

export default function About() {
  const [activeValue, setActiveValue] = useState(0);

  // Fetch team members from CMS
  const { data: teamMembers, isLoading: teamLoading } = trpc.team.getAll.useQuery();

  useEffect(() => {
    document.title = "About Us | Pixel Bloom";
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const values = [
    { 
      icon: Lightbulb, 
      title: "Think Outside the Box", 
      desc: "We challenge conventions and explore uncharted creative territories. Every project is an opportunity to redefine what's possible.",
      color: "from-yellow-400 to-orange-500"
    },
    { 
      icon: Zap, 
      title: "Move Fast, Create Impact", 
      desc: "Speed without sacrifice. We deliver exceptional work at the pace modern brands demand, without compromising on quality or strategy.",
      color: "from-purple-400 to-pink-500"
    },
    { 
      icon: Heart, 
      title: "Storytelling First", 
      desc: "Every brand has a story worth telling. We don't just create content—we craft narratives that resonate, connect, and inspire action.",
      color: "from-red-400 to-rose-500"
    },
    { 
      icon: Users, 
      title: "Partnership Over Transactions", 
      desc: "We're not vendors—we're collaborators. Your success is our success, and we invest in relationships that grow beyond single projects.",
      color: "from-blue-400 to-cyan-500"
    }
  ];

  const differentiators = [
    {
      title: "Ghanaian Roots, Global Vision",
      description: "Based in Ghana, we bring a unique perspective that blends African creativity with international standards. We understand local markets deeply while thinking globally."
    },
    {
      title: "The BLOOM Framework",
      description: "Our proprietary storytelling system isn't just theory—it's a proven methodology that transforms how brands communicate and connect with their audiences."
    },
    {
      title: "Full-Spectrum Creativity",
      description: "From brand strategy to video production, photography to digital campaigns—we're not a one-trick agency. We're a complete creative ecosystem."
    },
    {
      title: "Data Meets Design",
      description: "Beautiful work that performs. We marry aesthetic excellence with strategic insight, ensuring every creative decision drives measurable results."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <motion.section 
          className="container px-4 md:px-8 mb-20 md:mb-32"
          initial="initial"
          animate="animate"
          variants={staggerChildren}
        >
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <h1 className="font-display font-bold text-5xl md:text-8xl mb-6 leading-tight">
              We Don't Follow{" "}
              <span className="text-primary">The Playbook</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We're a Ghanaian creative agency that thinks differently. We don't chase trends—we set them. 
              We don't follow formulas—we create frameworks.
            </p>
          </motion.div>
        </motion.section>

        {/* Mission & Vision Section */}
        <section className="bg-gradient-to-br from-primary/5 to-purple-500/5 py-24 md:py-32 mb-20">
          <div className="container px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-lg">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="font-display font-bold text-4xl">Our Mission</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower brands to tell stories that matter—stories that break through the noise, create emotional connections, and drive real business impact.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  We exist to prove that African creativity can compete—and win—on the global stage, while staying rooted in the authenticity and richness of our local culture.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="font-display font-bold text-4xl">Our Vision</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become Africa's most innovative storytelling agency—recognized not just for beautiful work, but for work that transforms businesses and shapes culture.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  We envision a future where Ghanaian creativity is synonymous with excellence, where our frameworks become industry standards, and where every brand we touch blooms into its fullest potential.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section className="container px-4 md:px-8 mb-32">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
              What Makes Us <span className="text-primary">Different</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not your typical agency. Here's why brands choose to bloom with us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <h3 className="font-display font-bold text-2xl mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-gradient-to-br from-primary/5 to-purple-500/5 py-24 md:py-32 mb-20">
          <div className="container px-4 md:px-8">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
                Our <span className="text-primary">Values</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide every decision, every project, every partnership.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    className="group cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    onClick={() => setActiveValue(index)}
                  >
                    <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-full">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-xl mb-4 group-hover:text-primary transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {value.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="container px-4 md:px-8 mb-32">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
              Meet The <span className="text-primary">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The creative minds and strategic thinkers behind every bloom.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 justify-items-center">
            {teamLoading ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">Loading team members...</p>
              </div>
            ) : teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member: any, index: number) => (
                <motion.div 
                  key={member.id} 
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="aspect-square overflow-hidden rounded-2xl mb-6 bg-gradient-to-br from-primary/20 to-purple-500/20 relative shadow-lg group-hover:shadow-2xl transition-all duration-300 flex items-center justify-center">
                    {member.photo ? (
                      <LazyImage 
                        src={member.photo} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                      />
                    ) : (
                      <div className="text-center">
                        <Users className="w-24 h-24 text-primary/40 mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground">Photo Coming Soon</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-4 pb-8">
                      {member.linkedin && (
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20">
                          <Linkedin size={24} />
                        </a>
                      )}
                      {member.instagram && (
                        <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20">
                          <Instagram size={24} />
                        </a>
                      )}
                      {member.twitter && (
                        <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20">
                          <Twitter size={24} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Users className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground">No team members found. Add team members in the admin panel.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
