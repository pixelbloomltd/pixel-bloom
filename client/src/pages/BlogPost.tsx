import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getPostBySlug, Post } from "@/lib/posts";
import { Streamdown } from "streamdown";
import { Loader2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import LazyImage from "@/components/LazyImage";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      if (params?.slug) {
        const data = await getPostBySlug(params.slug);
        setPost(data);
        if (data) {
          document.title = `${data.title} | Pixel Bloom`;
        }
      }
      setLoading(false);
    }
    loadPost();
  }, [params?.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center p-4">
        <h1 className="font-display font-bold text-4xl mb-4">Post Not Found</h1>
        <Link href="/blog" className="text-primary hover:underline">Return to Blog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      
      <main className="flex-grow pt-32 pb-20">
        <article className="container mx-auto px-4 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </Link>

          <div className="mb-12">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="text-primary font-medium tracking-wider uppercase">{post.tags[0]}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-8">{post.title}</h1>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-secondary/20 mb-12">
              <LazyImage 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="prose prose-lg prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary prose-img:rounded-lg">
            <Streamdown>{post.content}</Streamdown>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
