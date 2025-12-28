import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Camera, Video, Lightbulb, TrendingUp } from "lucide-react";
import { useHeroSection, usePageSection } from "@/hooks/useCMSContent";

// Category configuration
const categories = [
  { id: 'Photography', label: 'Photography', icon: Camera },
  { id: 'Video Production', label: 'Video Production', icon: Video },
  { id: 'Digital Marketing', label: 'Digital Marketing', icon: TrendingUp },
  { id: 'Brand Strategy', label: 'Brand Strategy', icon: Lightbulb },
];

// Fallback projects for loading state
const fallbackProjects = [
  {
    id: 1,
    title: "Lumina Fashion Week",
    category: "Video Production",
    description: "A cinematic campaign showcasing the latest collection with stunning visuals and dynamic storytelling.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=800&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Quantum X Launch",
    category: "Brand Strategy",
    description: "Complete brand identity and launch campaign for a revolutionary tech product.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
    featured: false
  },
  {
    id: 3,
    title: "Solstice Lifestyle",
    category: "Digital Marketing",
    description: "Multi-platform campaign celebrating authentic moments and diverse stories.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop",
    featured: false
  }
];

interface WorkProps {
  homepageOnly?: boolean; // If true, only show items with showOnHomepage enabled
}

export default function Work({ homepageOnly = false }: WorkProps = {}) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { data: portfolioData, isLoading } = trpc.portfolio.getAll.useQuery();
  
  // Filter for homepage if needed
  const filteredPortfolioData = homepageOnly 
    ? portfolioData?.filter(item => item.showOnHomepage)
    : portfolioData;
  const { hero } = useHeroSection('work');
  const { section: introSection } = usePageSection('work', 'intro');

  // Map database data to component format
  const allProjects = filteredPortfolioData?.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description || '',
    image: item.image || 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop',
    featured: item.featured || false
  })) || fallbackProjects;

  // Filter by selected category
  const projects = selectedCategory 
    ? allProjects.filter(p => p.category === selectedCategory)
    : allProjects;

  // Group projects by category
  const projectsByCategory = categories.reduce((acc, cat) => {
    acc[cat.id] = allProjects.filter(p => p.category === cat.id);
    return acc;
  }, {} as Record<string, typeof allProjects>);

  // Get featured project
  const featuredProject = projects.find(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured); // Show all regular projects

  return (
    <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
      <div className="container px-4 md:px-8">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 space-y-4 md:space-y-6">
          <span className="text-primary font-medium tracking-widest uppercase text-xs md:text-sm">
            {hero?.subheading || 'Selected Works'}
          </span>
          <h2 className="font-display font-bold text-4xl md:text-7xl tracking-tighter">
            {hero?.heading || 'Featured Projects'}
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl">
            {introSection?.description || 'Explore our work across Photography, Video Production, Digital Marketing, and Brand Strategy'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "px-6 py-3 rounded-lg font-medium text-sm md:text-base transition-all duration-300 flex items-center gap-2",
              selectedCategory === null
                ? "bg-primary text-white shadow-lg shadow-primary/30"
                : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
            )}
          >
            All Projects
          </button>
          {categories.map((cat) => {
            const Icon = cat.icon;
            const count = projectsByCategory[cat.id]?.length || 0;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "px-6 py-3 rounded-lg font-medium text-sm md:text-base transition-all duration-300 flex items-center gap-2",
                  selectedCategory === cat.id
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                )}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
                <span className="ml-1 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Display */}
        {projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/50 text-lg">No projects in this category yet.</p>
          </div>
        ) : (
          <>
            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              
              {/* Featured Project - Full Width on Mobile, Left Column on Desktop */}
              {featuredProject && (
                <Link href={`/work/${featuredProject.id}`}>
                  <div
                    className="relative group overflow-hidden cursor-pointer rounded-lg md:row-span-2 h-[400px] md:h-[700px]"
                    onMouseEnter={() => setHoveredId(featuredProject.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                  <div className="absolute inset-0 bg-zinc-900">
                    <LazyImage
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      width="1200"
                      height="800"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <span className="inline-block px-3 py-1 bg-primary/90 text-white text-xs font-semibold tracking-wider uppercase rounded mb-4">
                        {featuredProject.category}
                      </span>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-3 md:mb-4">
                        {featuredProject.title}
                      </h3>
                      <p className="text-white/90 text-sm md:text-lg max-w-xl leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {featuredProject.description}
                      </p>
                      <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="text-primary font-medium text-sm flex items-center gap-2">
                          View Project
                          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                  </div>
                </Link>
              )}

              {/* Regular Projects - Right Column */}
              {regularProjects.map((project) => (
                <Link key={project.id} href={`/work/${project.id}`}>
                  <div
                    className="relative group overflow-hidden cursor-pointer rounded-lg h-[350px] md:h-[340px]"
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                  <div className="absolute inset-0 bg-zinc-900">
                    <LazyImage
                      src={project.image}
                      alt={project.title}
                      width="800"
                      height="600"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <span className="inline-block px-3 py-1 bg-primary/90 text-white text-xs font-semibold tracking-wider uppercase rounded mb-3">
                        {project.category}
                      </span>
                      <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white/80 text-sm md:text-base leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* View All Button */}
        <div className="flex justify-center mt-12 md:mt-20">
          <Link href="/work">
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-lg h-14 md:h-16 px-8 md:px-12 text-base md:text-lg border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 min-h-[56px]"
            >
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
