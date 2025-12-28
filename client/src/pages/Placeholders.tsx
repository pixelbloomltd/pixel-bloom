import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Construction } from "lucide-react";

export function QuizPlaceholder() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      <main className="flex-grow flex items-center justify-center pt-32 pb-16">
        <div className="container px-4 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
            <Construction className="w-10 h-10" />
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">Strategy Quiz</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            This feature is coming soon. We're building an interactive assessment to help you find your perfect marketing strategy.
          </p>
          <Link href="/">
            <Button size="lg" variant="outline">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function ProductionHubPlaceholder() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation variant="dark" />
      <main className="flex-grow flex items-center justify-center pt-32 pb-16">
        <div className="container px-4 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
            <Construction className="w-10 h-10" />
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">Production Hub</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            This feature is coming soon. You'll be able to book creative sessions and manage your production projects here.
          </p>
          <Link href="/">
            <Button size="lg" variant="outline">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
