export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
  project?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "CMO",
    company: "Lumina Fashion",
    image: "/images/team-1.png",
    content: "Pixel Bloom transformed our brand identity with their exceptional creative vision. The video campaign they produced exceeded all expectations and drove a 300% increase in engagement.",
    rating: 5,
    project: "Lumina Fashion Week Campaign"
  },
  {
    id: "2",
    name: "Marcus Chen",
    role: "Founder & CEO",
    company: "Quantum X",
    image: "/images/team-2.png",
    content: "Working with Pixel Bloom was a game-changer for our product launch. Their strategic approach and production quality helped us make a massive impact in a crowded market.",
    rating: 5,
    project: "Quantum X Launch Event"
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    role: "Brand Director",
    company: "Solstice Lifestyle",
    image: "/images/team-3.png",
    content: "The team at Pixel Bloom doesn't just execute—they innovate. Their multi-platform campaign captured our brand essence perfectly and resonated with our audience authentically.",
    rating: 5,
    project: "Solstice Lifestyle Brand Campaign"
  },
  {
    id: "4",
    name: "David Park",
    role: "Marketing Director",
    company: "TechVision Inc",
    image: "/images/team-1.png",
    content: "Pixel Bloom's blend of creative production and data-driven strategy is unmatched. They helped us achieve our goals while staying true to our brand identity.",
    rating: 5,
    project: "TechVision Rebranding"
  },
  {
    id: "5",
    name: "Amanda Foster",
    role: "VP of Marketing",
    company: "Bloom Cosmetics",
    image: "/images/team-2.png",
    content: "From concept to execution, Pixel Bloom delivered excellence at every stage. Their attention to detail and creative storytelling elevated our brand to new heights.",
    rating: 5,
    project: "Bloom Cosmetics Launch"
  }
];

export function getTestimonials(): Testimonial[] {
  return testimonials;
}

export function getTestimonialById(id: string): Testimonial | undefined {
  return testimonials.find(t => t.id === id);
}

export function getFeaturedTestimonials(count: number = 3): Testimonial[] {
  return testimonials.slice(0, count);
}
