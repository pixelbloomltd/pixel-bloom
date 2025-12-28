import { Link } from "wouter";
import { Instagram, Linkedin, Twitter, Facebook, ArrowRight, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Newsletter from "@/components/Newsletter";

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground pt-20 md:pt-32 pb-12 border-t border-sidebar-border">
      <div className="container px-4 md:px-8">
        {/* Top Section: Newsletter & Branding */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="block">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-sm"></div>
                <h2 className="font-display font-bold text-3xl tracking-tighter">Pixel Bloom</h2>
              </div>
            </Link>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              We create brands that don't compete—they get chosen. From photography and video to music production and digital marketing, we bring your story to life using our proprietary BLOOM Framework.
            </p>
            <div className="flex gap-4">
              {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label="Social Media Link"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <Newsletter />
          </div>
        </div>

        {/* Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 border-t border-sidebar-border">
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg">Company</h3>
            <ul className="space-y-4">
              {["Work", "Services", "Strategy", "About", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg">Services</h3>
            <ul className="space-y-4">
              {["Brand Strategy", "Video Production", "Digital Marketing", "Social Media", "Web Design"].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-6">
            <h3 className="font-display font-bold text-lg">Contact</h3>
            <ul className="space-y-4">
              <li className="text-muted-foreground">
                <a href="mailto:info@pixelbloomltd.com" className="hover:text-primary transition-colors">info@pixelbloomltd.com</a>
              </li>
              <li className="text-muted-foreground">
                <a href="tel:+233506956992" className="hover:text-primary transition-colors">+233 (0) 50 695 6992</a>
              </li>
              <li className="text-muted-foreground">
                K. Asente Avenue,<br />
                Westland, Accra
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-8 border-t border-sidebar-border flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Pixel Bloom. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
