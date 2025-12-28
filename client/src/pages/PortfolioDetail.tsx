import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

export default function PortfolioDetail() {
  const [, params] = useRoute("/work/:id");
  const portfolioId = params?.id ? parseInt(params.id) : null;

  const { data: portfolio, isLoading } = trpc.portfolio.getById.useQuery(
    { id: portfolioId! },
    { enabled: !!portfolioId }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-32 text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/work">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-black text-white">
        <div className="container px-4 md:px-8">
          {/* Back Button */}
          <Link href="/work">
            <Button 
              variant="ghost" 
              className="mb-8 text-white/70 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>

          {/* Project Header */}
          <div className="max-w-4xl">
            <span className="inline-block px-4 py-2 bg-primary/90 text-white text-sm font-semibold tracking-wider uppercase rounded mb-6">
              {portfolio.category}
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6">
              {portfolio.title}
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              {portfolio.description}
            </p>

            {/* Project Meta */}
            <div className="flex flex-wrap gap-6 text-white/60">
              {portfolio.client && (
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>Client: {portfolio.client}</span>
                </div>
              )}
              {portfolio.year && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>Year: {portfolio.year}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5" />
                <span>{portfolio.category}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-16 bg-zinc-900">
        <div className="container px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <img
              src={portfolio.image}
              alt={portfolio.title}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold mb-6">About This Project</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {portfolio.description}
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-secondary/30 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Create Something Similar?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how we can bring your vision to life.
              </p>
              <Link href="/contact">
                <Button size="lg" className="rounded-lg">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
