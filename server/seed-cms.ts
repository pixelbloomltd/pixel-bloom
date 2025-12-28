import { db } from './db/index.js';
import { 
  heroSections, 
  pageSections, 
  siteSettings, 
  faqs, 
  stats, 
  processSteps,
  navigationItems,
  socialLinks
} from './db/schema.js';

async function seedCMS() {
  console.log('🌱 Seeding CMS content...');

  // ============================================================================
  // HERO SECTIONS
  // ============================================================================
  
  const heroData = [
    {
      pageSlug: 'home',
      heading: 'We Create Stories That Matter',
      subheading: 'Full-Stack Creative Production',
      description: 'From concept to execution, we bring your brand to life through photography, videography, and music production.',
      ctaText: 'Start Your Project',
      ctaLink: '/contact',
      backgroundType: 'video',
      mediaUrl: '/videos/hero-bg.mp4',
      isActive: true,
    },
    {
      pageSlug: 'about',
      heading: 'We Are Pixel Bloom',
      subheading: 'Creative Production Agency',
      description: 'A Ghanaian creative production house specializing in photography, videography, and music production.',
      ctaText: 'Meet The Team',
      ctaLink: '/about#team',
      backgroundType: 'gradient',
      backgroundValue: 'from-purple-600 to-pink-600',
      isActive: true,
    },
    {
      pageSlug: 'work',
      heading: 'Our Portfolio',
      subheading: 'Creative Excellence',
      description: 'Explore our collection of photography, videography, and music production projects.',
      backgroundType: 'color',
      backgroundValue: '#FAFAFA',
      isActive: true,
    },
    {
      pageSlug: 'services',
      heading: 'Our Services',
      subheading: 'What We Offer',
      description: 'Professional photography, videography, and music production services tailored to your needs.',
      ctaText: 'View Packages',
      ctaLink: '/production-hub',
      backgroundType: 'gradient',
      backgroundValue: 'from-blue-600 to-purple-600',
      isActive: true,
    },
    {
      pageSlug: 'strategy',
      heading: 'Strategic Vision',
      subheading: 'Data-Driven Approach',
      description: 'We don\'t just guess; we know. Our strategic approach is built on deep market insights and data-driven decision making.',
      ctaText: 'Develop Your Strategy',
      ctaLink: '/contact',
      backgroundType: 'color',
      backgroundValue: '#FFFFFF',
      isActive: true,
    },
    {
      pageSlug: 'contact',
      heading: 'Let\'s Create Together',
      subheading: 'Get In Touch',
      description: 'Ready to bring your vision to life? Contact us today and let\'s start creating something amazing.',
      backgroundType: 'gradient',
      backgroundValue: 'from-purple-600 to-pink-600',
      isActive: true,
    },
    {
      pageSlug: 'production-hub',
      heading: 'Production Hub',
      subheading: 'Professional Services',
      description: 'Explore our photography, videography, and music production packages designed for every budget.',
      ctaText: 'Book Now',
      ctaLink: '/contact',
      backgroundType: 'gradient',
      backgroundValue: 'from-indigo-600 to-purple-600',
      isActive: true,
    },
  ];

  for (const hero of heroData) {
    await db.insert(heroSections).values(hero).onConflictDoNothing();
  }
  console.log('✅ Hero sections seeded');

  // ============================================================================
  // SITE SETTINGS
  // ============================================================================

  const settings = [
    { settingKey: 'site_name', settingValue: 'Pixel Bloom', settingType: 'text', category: 'general', label: 'Site Name' },
    { settingKey: 'site_tagline', settingValue: 'Creative Production Agency', settingType: 'text', category: 'general', label: 'Site Tagline' },
    { settingKey: 'contact_email', settingValue: 'hello@pixelbloom.com', settingType: 'text', category: 'contact', label: 'Contact Email' },
    { settingKey: 'contact_phone', settingValue: '+233 XX XXX XXXX', settingType: 'text', category: 'contact', label: 'Contact Phone' },
    { settingKey: 'contact_address', settingValue: 'Accra, Ghana', settingType: 'text', category: 'contact', label: 'Contact Address' },
    { settingKey: 'seo_title', settingValue: 'Pixel Bloom | Creative Production Agency in Ghana', settingType: 'text', category: 'seo', label: 'SEO Title' },
    { settingKey: 'seo_description', settingValue: 'Professional photography, videography, and music production services in Ghana. We create stories that matter.', settingType: 'text', category: 'seo', label: 'SEO Description' },
    { settingKey: 'seo_keywords', settingValue: 'photography, videography, music production, Ghana, Accra, creative agency', settingType: 'text', category: 'seo', label: 'SEO Keywords' },
  ];

  for (const setting of settings) {
    await db.insert(siteSettings).values(setting).onConflictDoNothing();
  }
  console.log('✅ Site settings seeded');

  // ============================================================================
  // NAVIGATION ITEMS
  // ============================================================================

  const navItems = [
    { label: 'Work', href: '/work', sortOrder: 1, isActive: true },
    { label: 'Services', href: '/services', sortOrder: 2, isActive: true },
    { label: 'Strategy', href: '/strategy', sortOrder: 3, isActive: true },
    { label: 'About', href: '/about', sortOrder: 4, isActive: true },
    { label: 'Blog', href: '/blog', sortOrder: 5, isActive: true },
    { label: 'Contact', href: '/contact', sortOrder: 6, isActive: true },
    { label: 'Production Hub', href: '/production-hub', sortOrder: 7, isActive: true },
  ];

  for (const item of navItems) {
    await db.insert(navigationItems).values(item);
  }
  console.log('✅ Navigation items seeded');

  // ============================================================================
  // SOCIAL LINKS
  // ============================================================================

  const socials = [
    { platform: 'Instagram', url: 'https://instagram.com/pixelbloom', iconName: 'Instagram', sortOrder: 1, isActive: true },
    { platform: 'Facebook', url: 'https://facebook.com/pixelbloom', iconName: 'Facebook', sortOrder: 2, isActive: true },
    { platform: 'Twitter', url: 'https://twitter.com/pixelbloom', iconName: 'Twitter', sortOrder: 3, isActive: true },
    { platform: 'LinkedIn', url: 'https://linkedin.com/company/pixelbloom', iconName: 'Linkedin', sortOrder: 4, isActive: true },
    { platform: 'YouTube', url: 'https://youtube.com/@pixelbloom', iconName: 'Youtube', sortOrder: 5, isActive: true },
  ];

  for (const social of socials) {
    await db.insert(socialLinks).values(social);
  }
  console.log('✅ Social links seeded');

  // ============================================================================
  // STATS
  // ============================================================================

  const statsData = [
    { label: 'Projects Completed', value: '500', suffix: '+', iconName: 'Briefcase', pageSlug: 'home', sortOrder: 1, isActive: true },
    { label: 'Happy Clients', value: '200', suffix: '+', iconName: 'Users', pageSlug: 'home', sortOrder: 2, isActive: true },
    { label: 'Years Experience', value: '5', suffix: '+', iconName: 'Award', pageSlug: 'home', sortOrder: 3, isActive: true },
    { label: 'Team Members', value: '15', suffix: '', iconName: 'Heart', pageSlug: 'home', sortOrder: 4, isActive: true },
    { label: 'Projects Delivered', value: '500', suffix: '+', iconName: 'CheckCircle', pageSlug: 'about', sortOrder: 1, isActive: true },
    { label: 'Client Satisfaction', value: '98', suffix: '%', iconName: 'Star', pageSlug: 'about', sortOrder: 2, isActive: true },
    { label: 'Countries Served', value: '10', suffix: '+', iconName: 'Globe', pageSlug: 'about', sortOrder: 3, isActive: true },
  ];

  for (const stat of statsData) {
    await db.insert(stats).values(stat);
  }
  console.log('✅ Stats seeded');

  // ============================================================================
  // PROCESS STEPS
  // ============================================================================

  const processData = [
    {
      pageSlug: 'strategy',
      title: 'Discovery & Audit',
      description: 'We dive deep into your brand, analyzing your current position, competitors, and market opportunities to establish a baseline.',
      iconName: 'Target',
      sortOrder: 1,
      isActive: true,
    },
    {
      pageSlug: 'strategy',
      title: 'Strategic Planning',
      description: 'We develop a comprehensive roadmap that defines your brand voice, visual identity, and key messaging pillars.',
      iconName: 'Lightbulb',
      sortOrder: 2,
      isActive: true,
    },
    {
      pageSlug: 'strategy',
      title: 'Audience Connection',
      description: 'We identify and segment your target audience, creating user personas to ensure your message resonates with the right people.',
      iconName: 'Users',
      sortOrder: 3,
      isActive: true,
    },
    {
      pageSlug: 'strategy',
      title: 'Growth & Optimization',
      description: 'We continuously monitor performance and refine strategies based on real-time data to maximize ROI and brand impact.',
      iconName: 'TrendingUp',
      sortOrder: 4,
      isActive: true,
    },
  ];

  for (const step of processData) {
    await db.insert(processSteps).values(step);
  }
  console.log('✅ Process steps seeded');

  // ============================================================================
  // FAQs
  // ============================================================================

  const faqData = [
    {
      question: 'What services do you offer?',
      answer: 'We offer professional photography, videography, and music production services. Our packages range from basic to premium, catering to various budgets and needs.',
      category: 'Services',
      pageSlug: 'services',
      sortOrder: 1,
      isActive: true,
    },
    {
      question: 'How do I book a session?',
      answer: 'You can book a session by selecting a package on our Production Hub page and completing the booking form. Payment is processed securely through Paystack.',
      category: 'Booking',
      pageSlug: 'services',
      sortOrder: 2,
      isActive: true,
    },
    {
      question: 'What is your pricing?',
      answer: 'Our pricing varies based on the service and package you choose. We offer packages starting from GH₵ 500 for photography, GH₵ 1,000 for videography, and GH₵ 2,000 for music production.',
      category: 'Pricing',
      pageSlug: 'services',
      sortOrder: 3,
      isActive: true,
    },
    {
      question: 'Do you accept USD payments?',
      answer: 'Yes! We accept both GHS and USD payments. Our pricing is displayed in GHS with USD equivalents based on current exchange rates.',
      category: 'Payment',
      pageSlug: 'services',
      sortOrder: 4,
      isActive: true,
    },
    {
      question: 'How long does delivery take?',
      answer: 'Delivery times vary by service: Photography (3-5 days), Videography (7-14 days), Music Production (14-21 days). Rush delivery is available for an additional fee.',
      category: 'Delivery',
      pageSlug: 'services',
      sortOrder: 5,
      isActive: true,
    },
  ];

  for (const faq of faqData) {
    await db.insert(faqs).values(faq);
  }
  console.log('✅ FAQs seeded');

  // ============================================================================
  // PAGE SECTIONS
  // ============================================================================

  const sections = [
    {
      pageSlug: 'home',
      sectionKey: 'services_intro',
      sectionType: 'text',
      title: 'What We Do',
      description: 'We specialize in creating compelling visual and audio content that tells your story.',
      sortOrder: 1,
      isActive: true,
    },
    {
      pageSlug: 'about',
      sectionKey: 'mission',
      sectionType: 'text',
      title: 'Our Mission',
      description: 'To empower brands and individuals through exceptional creative production that captures authentic stories and drives meaningful connections.',
      sortOrder: 1,
      isActive: true,
    },
    {
      pageSlug: 'about',
      sectionKey: 'vision',
      sectionType: 'text',
      title: 'Our Vision',
      description: 'To be West Africa\'s leading creative production agency, recognized for innovation, quality, and impact.',
      sortOrder: 2,
      isActive: true,
    },
  ];

  for (const section of sections) {
    await db.insert(pageSections).values(section).onConflictDoNothing();
  }
  console.log('✅ Page sections seeded');

  console.log('🎉 CMS content seeding completed!');
}

// Run the seed function
seedCMS().catch(console.error);
