import { Camera, Video, Music, Package, Clock, Users, Zap } from "lucide-react";

export interface ProductionPackage {
  id: string;
  name: string;
  price: number;
  currency: string;
  duration: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface ProductionService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  color: string;
  bgColor: string;
  heroImage: string;
  gallery: string[];
  process: {
    title: string;
    description: string;
  }[];
  packages: ProductionPackage[];
}

export const productionServices: Record<string, ProductionService> = {
  photography: {
    id: "photography",
    title: "Photography",
    subtitle: "Editorial & Product",
    description: "Capture your brand's essence with high-end editorial and product photography. Our studio is equipped with state-of-the-art lighting and backdrops to bring your vision to life.",
    icon: Camera,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    heroImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
    gallery: [
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1496096265110-f83ad7f96608?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
    ],
    process: [
      {
        title: "Concept & Moodboard",
        description: "We start by understanding your brand identity and creating a visual direction."
      },
      {
        title: "Production & Shoot",
        description: "Our team handles everything from lighting setup to art direction on the day of the shoot."
      },
      {
        title: "Retouching & Delivery",
        description: "High-end retouching to ensure every image is polished and ready for campaign use."
      }
    ],
    packages: [
      {
        id: "photo-starter",
        name: "Starter Session",
        price: 4990,
        currency: "₵",
        duration: "2 Hours",
        description: "Perfect for social media content and headshots.",
        features: ["2 Hour Studio Time", "10 Retouched Images", "Online Gallery", "1 Outfit Change"]
      },
      {
        id: "photo-pro",
        name: "Brand Campaign",
        price: 12990,
        currency: "₵",
        duration: "Half Day",
        description: "Comprehensive shoot for website and ad campaigns.",
        features: ["4 Hour Studio Time", "30 Retouched Images", "Art Direction", "3 Outfit Changes", "Makeup Artist Included"],
        recommended: true
      },
      {
        id: "photo-enterprise",
        name: "Full Production",
        price: 24990,
        currency: "₵",
        duration: "Full Day",
        description: "Complete visual overhaul for major product launches.",
        features: ["8 Hour Studio Time", "Unlimited Selects", "Full Creative Team", "Stylist & MUA", "Lunch Provided"]
      }
    ]
  },
  videography: {
    id: "videography",
    title: "Videography",
    subtitle: "Commercial & Social",
    description: "Tell your story through cinematic commercials, social content, and brand films. We specialize in high-impact visuals that drive engagement.",
    icon: Video,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    heroImage: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000",
    gallery: [
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44c?w=800&h=600&fit=crop"
    ],
    process: [
      {
        title: "Script & Storyboard",
        description: "We craft a compelling narrative and plan every shot before the camera rolls."
      },
      {
        title: "Filming",
        description: "Using cinema-grade cameras and lighting to capture stunning 4K footage."
      },
      {
        title: "Editing & Color",
        description: "Professional editing, color grading, and sound mixing for a broadcast-ready result."
      }
    ],
    packages: [
      {
        id: "video-social",
        name: "Social Reels",
        price: 7990,
        currency: "₵",
        duration: "3 Hours",
        description: "Engaging short-form content for Instagram and TikTok.",
        features: ["3 Hour Shoot", "5 Edited Reels (15-30s)", "Vertical Format", "Licensed Music"]
      },
      {
        id: "video-brand",
        name: "Brand Film",
        price: 19990,
        currency: "₵",
        duration: "Full Day",
        description: "A cinematic overview of your brand or product.",
        features: ["8 Hour Shoot", "1 Main Film (2-3 mins)", "3 Social Cutdowns", "Drone Footage", "Professional Voiceover"],
        recommended: true
      },
      {
        id: "video-commercial",
        name: "TV Commercial",
        price: 49990,
        currency: "₵",
        duration: "2 Days",
        description: "Broadcast-quality commercial production.",
        features: ["2 Day Shoot", "Full Cast & Crew", "Scriptwriting", "Custom Score", "Broadcast Rights"]
      }
    ]
  },
  music: {
    id: "music",
    title: "Music & Audio",
    subtitle: "Sound Design & Scoring",
    description: "Elevate your visuals with custom sound design, scoring, and audio branding. Our sound engineers create immersive sonic experiences.",
    icon: Music,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    heroImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1000",
    gallery: [
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=600&fit=crop"
    ],
    process: [
      {
        title: "Sonic Branding",
        description: "Defining the auditory identity of your brand."
      },
      {
        title: "Composition",
        description: "Creating original scores and soundscapes tailored to your visuals."
      },
      {
        title: "Mixing & Mastering",
        description: "Finalizing the audio to industry standards for all platforms."
      }
    ],
    packages: [
      {
        id: "audio-logo",
        name: "Audio Logo",
        price: 2990,
        currency: "₵",
        duration: "1 Week",
        description: "A memorable 3-5 second sonic signature for your brand.",
        features: ["3 Concepts", "Full Usage Rights", "All File Formats", "2 Revisions"]
      },
      {
        id: "audio-podcast",
        name: "Podcast Intro",
        price: 5990,
        currency: "₵",
        duration: "2 Weeks",
        description: "Professional intro and outro music for your podcast.",
        features: ["Intro & Outro Tracks", "Background Loop", "Voiceover Mixing", "Professional Mastering"],
        recommended: true
      },
      {
        id: "audio-score",
        name: "Custom Score",
        price: 14990,
        currency: "₵",
        duration: "Custom",
        description: "Original music scoring for video projects.",
        features: ["Up to 5 Minutes", "Synced to Picture", "Live Instruments", "Stem Delivery", "Exclusive Rights"]
      }
    ]
  }
};
