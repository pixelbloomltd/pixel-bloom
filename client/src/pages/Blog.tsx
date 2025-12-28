import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Loader2 } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import SEO from "@/components/SEO";

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const { data: posts, isLoading: loading } = trpc.blog.getAll.useQuery();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil((posts?.length || 0) / POSTS_PER_PAGE);
  const currentPosts = (posts || []).slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Insights & News | Pixel Bloom"
        description="Explore our latest articles on creative production, marketing trends, and brand strategy. Get expert insights from the Pixel Bloom team."
        keywords="marketing blog, creative production insights, brand strategy articles, video marketing tips, digital marketing trends"
      />
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-bold text-5xl md:text-7xl mb-6">Insights</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-16">
            Thoughts, trends, and behind-the-scenes stories from the world of creative production and marketing.
          </p>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-primary" size={48} />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                {currentPosts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`}>
                    <Card className="bg-white border border-border rounded-lg overflow-hidden group cursor-pointer h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                      <div className="aspect-video overflow-hidden bg-secondary/20">
                        <LazyImage 
                          src={post.image} 
                          alt={post.title} 
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105" 
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-center mb-3 text-sm text-muted-foreground">
                          <span className="text-primary font-medium tracking-wider uppercase text-xs">{post.tags && post.tags.length > 0 ? post.tags[0] : 'Article'}</span>
                          <span className="text-xs">{post.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-2xl mb-3 leading-tight group-hover:text-primary transition-colors">{post.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">{post.content.substring(0, 150)}...</p>
                        <Button variant="link" className="p-0 h-auto text-foreground font-medium group-hover:text-primary decoration-primary/50 hover:decoration-primary self-start">Read Article &rarr;</Button>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-4">
                  <Button 
                    variant="outline" 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="flex items-center text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button 
                    variant="outline" 
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
