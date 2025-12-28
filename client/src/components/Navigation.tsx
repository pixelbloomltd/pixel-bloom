import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  variant?: "default" | "dark";
}

export default function Navigation({ variant = "default" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
    { name: "Strategy", href: "/strategy" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  // Determine if we should show dark text/logo based on scroll state OR variant
  // If variant is "dark", we always show dark text unless scrolled (which is also dark text)
  // Actually, if variant is "dark", it means the background is light, so we need dark text immediately.
  // If variant is "default" (home), we need white text initially, then dark when scrolled.
  
  const useDarkTheme = isScrolled || variant === "dark";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-48 h-16 overflow-hidden">
            <img 
              src="/images/PIXELBLOOMLOGO.png" 
              alt="Pixel Bloom Logo" 
              className={cn(
                "object-contain w-full h-full transition-all duration-500 group-hover:scale-105 origin-left",
                !useDarkTheme && "brightness-0 invert"
              )}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors hover:text-primary relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full",
                location === link.href
                  ? "text-primary after:w-full"
                  : useDarkTheme
                  ? "text-foreground/80"
                  : "text-white/90"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/production-hub">
            <Button 
              variant={useDarkTheme ? "default" : "secondary"}
              className="rounded-none font-display font-semibold tracking-wide"
            >
              Production Hub
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-foreground min-w-[48px] min-h-[48px] flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={cn("w-6 h-6", useDarkTheme ? "text-foreground" : "text-white")} />
          ) : (
            <Menu className={cn("w-6 h-6", useDarkTheme ? "text-foreground" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] bg-background z-40 md:hidden flex flex-col p-8 gap-8 animate-in slide-in-from-right-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-3xl font-display font-bold text-foreground hover:text-primary transition-colors py-2 block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/production-hub" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
            <Button className="w-full rounded-none mt-4 text-lg py-6 min-h-[60px]">
              Production Hub
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
