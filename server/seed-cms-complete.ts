import { db } from './db';
import { heroSections, pageSections, siteSettings, faqs, stats, processSteps, navigationItems, socialLinks } from './db/schema';

async function seedCompleteCMS() {
  console.log('🌱 Seeding complete CMS content...');

  try {
    // Clear existing data
    await db.delete(heroSections);
    await db.delete(pageSections);
    await db.delete(faqs);
    await db.delete(stats);
    await db.delete(processSteps);
    await db.delete(navigationItems);
    await db.delete(socialLinks);
    console.log('✅ Cleared existing CMS data');

    // === HERO SECTIONS ===
    console.log('📝 Seeding hero sections...');
    
    await db.insert(heroSections).values([
      {
        pageSlug: 'home',
        heading: 'Strategic Vision',
        subheading: 'Creative Execution',
        description: 'We create storytelling frameworks and compelling visual and audio content that bring your brand\'s story to life.',
        ctaText: 'Explore Our Work',
        ctaLink: '/work',
        backgroundType: 'image',
        backgroundValue: '/images/hero-cinematic.png',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'work',
        heading: 'Selected Works',
        subheading: 'Featured Projects',
        description: 'A showcase of our finest productions and campaigns. From high-energy commercials to immersive brand experiences.',
        ctaText: 'View All Projects',
        ctaLink: '/work',
        backgroundType: 'gradient',
        backgroundValue: 'from-purple-900 via-black to-black',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'services',
        heading: 'Our Services',
        subheading: null,
        description: 'We offer a comprehensive suite of creative and strategic services designed to elevate your brand in the digital landscape.',
        ctaText: 'Get Started',
        ctaLink: '/contact',
        backgroundType: 'color',
        backgroundValue: '#FAFAFA',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'about',
        heading: 'About Pixel Bloom',
        subheading: 'Who We Are',
        description: 'A creative agency based in Ghana, dedicated to crafting compelling stories through visual and strategic excellence.',
        ctaText: 'Meet the Team',
        ctaLink: '/about#team',
        backgroundType: 'gradient',
        backgroundValue: 'from-gray-900 to-gray-800',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'contact',
        heading: 'Let\'s Create Together',
        subheading: 'Get in Touch',
        description: 'Ready to bring your vision to life? Reach out and let\'s start a conversation about your next project.',
        ctaText: null,
        ctaLink: null,
        backgroundType: 'gradient',
        backgroundValue: 'from-purple-900 to-black',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'blog',
        heading: 'Our Blog',
        subheading: 'Insights & Stories',
        description: 'Thoughts on creativity, marketing, and the evolving digital landscape.',
        ctaText: null,
        ctaLink: null,
        backgroundType: 'gradient',
        backgroundValue: 'from-gray-900 to-gray-700',
        mediaUrl: null,
        isActive: true,
      },
      {
        pageSlug: 'strategy',
        heading: 'Strategic Vision',
        subheading: null,
        description: 'Our proven framework for building brands that resonate and campaigns that convert.',
        ctaText: 'Start Your Strategy',
        ctaLink: '/contact',
        backgroundType: 'color',
        backgroundValue: '#FFFFFF',
        mediaUrl: null,
        isActive: true,
      },
    ]);
    console.log('✅ Hero sections seeded');

    // === PAGE SECTIONS ===
    console.log('📝 Seeding page sections...');
    
    await db.insert(pageSections).values([
      // Home page
      {
        pageSlug: 'home',
        sectionKey: 'services_intro',
        sectionType: 'text',
        title: 'What We Do',
        description: 'We create storytelling frameworks and compelling visual and audio content that bring your brand\'s story to life.',
        content: null,
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 1,
        isActive: true,
      },
      
      // Work page
      {
        pageSlug: 'work',
        sectionKey: 'intro',
        sectionType: 'text',
        title: 'Selected Works',
        description: 'Explore our work across Photography, Video Production, Digital Marketing, and Brand Strategy',
        content: null,
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 1,
        isActive: true,
      },
      
      // Services page - Creative Production
      {
        pageSlug: 'services',
        sectionKey: 'service_production',
        sectionType: 'service',
        title: 'Creative Production',
        description: 'We bring stories to life through high-end video production and photography. From concept to final cut, our team handles every aspect of the production process.',
        content: JSON.stringify({
          features: [
            'Commercial Video',
            'Brand Photography',
            'Post-Production',
            'Motion Graphics',
            'Sound Design'
          ],
          image: '/images/production-set.png',
          icon: 'Camera'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 1,
        isActive: true,
      },
      
      // Services page - Digital Marketing
      {
        pageSlug: 'services',
        sectionKey: 'service_marketing',
        sectionType: 'service',
        title: 'Digital Marketing',
        description: 'Data-driven strategies designed to grow your audience and convert leads. We optimize your digital presence across all relevant channels.',
        content: JSON.stringify({
          features: [
            'Social Media Management',
            'Paid Advertising (PPC)',
            'SEO Optimization',
            'Email Marketing',
            'Content Strategy'
          ],
          image: '/images/marketing-strategy.png',
          icon: 'Megaphone'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 2,
        isActive: true,
      },
      
      // Services page - Brand Strategy
      {
        pageSlug: 'services',
        sectionKey: 'service_strategy',
        sectionType: 'service',
        title: 'Brand Strategy',
        description: 'Building strong foundations for lasting brands. We define your voice, visual identity, and market positioning to ensure you stand out.',
        content: JSON.stringify({
          features: [
            'Brand Identity',
            'Market Research',
            'Competitor Analysis',
            'Brand Guidelines',
            'Positioning Strategy'
          ],
          image: '/images/creative-team.png',
          icon: 'PenTool'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 3,
        isActive: true,
      },
      
      // Services page - Web & Digital
      {
        pageSlug: 'services',
        sectionKey: 'service_web',
        sectionType: 'service',
        title: 'Web & Digital',
        description: 'Creating immersive digital experiences that captivate and convert. We build fast, responsive, and beautiful websites.',
        content: JSON.stringify({
          features: [
            'Web Design',
            'Frontend Development',
            'E-commerce Solutions',
            'UI/UX Design',
            'Web Maintenance'
          ],
          image: '/images/hero-cinematic.png',
          icon: 'Monitor'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 4,
        isActive: true,
      },
      
      // Services page - CTA
      {
        pageSlug: 'services',
        sectionKey: 'cta',
        sectionType: 'cta',
        title: 'Ready to transform your brand?',
        description: 'Let\'s collaborate to build something extraordinary together.',
        content: JSON.stringify({
          buttonText: 'Get in Touch',
          buttonLink: '/contact'
        }),
        backgroundType: 'color',
        backgroundValue: 'bg-secondary/20',
        sortOrder: 5,
        isActive: true,
      },
      
      // About page - Mission
      {
        pageSlug: 'about',
        sectionKey: 'mission',
        sectionType: 'text_image',
        title: 'Our Mission',
        description: 'At Pixel Bloom, we believe in the power of storytelling to transform brands and connect with audiences on a deeper level. Our mission is to craft compelling narratives through high-quality visual content and strategic marketing that drives real results.',
        content: JSON.stringify({
          image: '/images/hero-cinematic.png'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 1,
        isActive: true,
      },
      
      // About page - Values
      {
        pageSlug: 'about',
        sectionKey: 'values',
        sectionType: 'list',
        title: 'Our Values',
        description: 'The principles that guide everything we do',
        content: JSON.stringify({
          items: [
            {
              title: 'Creativity First',
              description: 'We push boundaries and think outside the box to deliver unique solutions.'
            },
            {
              title: 'Strategic Thinking',
              description: 'Every creative decision is backed by data and strategic insight.'
            },
            {
              title: 'Client Partnership',
              description: 'We work collaboratively with our clients as true partners in success.'
            },
            {
              title: 'Excellence',
              description: 'We maintain the highest standards in every project we undertake.'
            }
          ]
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 2,
        isActive: true,
      },
      
      // Contact page - Info
      {
        pageSlug: 'contact',
        sectionKey: 'contact_info',
        sectionType: 'contact',
        title: 'Contact Information',
        description: 'Get in touch with us',
        content: JSON.stringify({
          email: 'hello@pixelbloom.com',
          phone: '+233 XX XXX XXXX',
          address: 'Accra, Ghana',
          hours: 'Mon-Fri: 9:00 AM - 6:00 PM'
        }),
        backgroundType: 'none',
        backgroundValue: null,
        sortOrder: 1,
        isActive: true,
      },
    ]);
    console.log('✅ Page sections seeded');

    // === PROCESS STEPS (for Strategy page) ===
    console.log('📝 Seeding process steps...');
    
    await db.insert(processSteps).values([
      {
        pageSlug: 'strategy',
        stepNumber: 1,
        title: 'Discovery',
        description: 'We start by understanding your brand, audience, and goals through in-depth research and stakeholder interviews.',
        iconName: 'Search',
        isActive: true,
        sortOrder: 1,
      },
      {
        pageSlug: 'strategy',
        stepNumber: 2,
        title: 'Strategy',
        description: 'Based on insights, we develop a comprehensive strategy that aligns with your business objectives.',
        iconName: 'Target',
        isActive: true,
        sortOrder: 2,
      },
      {
        pageSlug: 'strategy',
        stepNumber: 3,
        title: 'Creation',
        description: 'Our creative team brings the strategy to life through compelling visual and written content.',
        iconName: 'Palette',
        isActive: true,
        sortOrder: 3,
      },
      {
        pageSlug: 'strategy',
        stepNumber: 4,
        title: 'Launch',
        description: 'We execute the campaign across chosen channels with precision and monitor performance closely.',
        iconName: 'Rocket',
        isActive: true,
        sortOrder: 4,
      },
      {
        pageSlug: 'strategy',
        stepNumber: 5,
        title: 'Optimize',
        description: 'Continuous analysis and refinement ensure maximum impact and ROI over time.',
        iconName: 'TrendingUp',
        isActive: true,
        sortOrder: 5,
      },
    ]);
    console.log('✅ Process steps seeded');

    // === NAVIGATION ITEMS ===
    console.log('📝 Seeding navigation items...');
    
    await db.insert(navigationItems).values([
      { label: 'Home', href: '/', sortOrder: 1, isActive: true },
      { label: 'About', href: '/about', sortOrder: 2, isActive: true },
      { label: 'Services', href: '/services', sortOrder: 3, isActive: true },
      { label: 'Work', href: '/work', sortOrder: 4, isActive: true },
      { label: 'Strategy', href: '/strategy', sortOrder: 5, isActive: true },
      { label: 'Blog', href: '/blog', sortOrder: 6, isActive: true },
      { label: 'Contact', href: '/contact', sortOrder: 7, isActive: true },
    ]);
    console.log('✅ Navigation items seeded');

    // === SOCIAL LINKS ===
    console.log('📝 Seeding social links...');
    
    await db.insert(socialLinks).values([
      { platform: 'Instagram', url: 'https://instagram.com/pixelbloom', iconName: 'Instagram', sortOrder: 1, isActive: true },
      { platform: 'Twitter', url: 'https://twitter.com/pixelbloom', iconName: 'Twitter', sortOrder: 2, isActive: true },
      { platform: 'LinkedIn', url: 'https://linkedin.com/company/pixelbloom', iconName: 'Linkedin', sortOrder: 3, isActive: true },
      { platform: 'Facebook', url: 'https://facebook.com/pixelbloom', iconName: 'Facebook', sortOrder: 4, isActive: true },
    ]);
    console.log('✅ Social links seeded');

    // === SITE SETTINGS ===
    console.log('📝 Updating site settings...');
    
    await db.delete(siteSettings);
    await db.insert(siteSettings).values([
      { settingKey: 'site_name', settingValue: 'Pixel Bloom', category: 'general' },
      { settingKey: 'site_tagline', settingValue: 'Creative Production & Marketing Agency', category: 'general' },
      { settingKey: 'site_description', settingValue: 'We blend high-end video production with data-driven marketing strategies. Transform your brand with cinematic storytelling and strategic campaigns.', category: 'seo' },
      { settingKey: 'contact_email', settingValue: 'hello@pixelbloom.com', category: 'contact' },
      { settingKey: 'contact_phone', settingValue: '+233 XX XXX XXXX', category: 'contact' },
      { settingKey: 'contact_address', settingValue: 'Accra, Ghana', category: 'contact' },
      { settingKey: 'footer_text', settingValue: '© 2025 Pixel Bloom. All rights reserved.', category: 'general' },
    ]);
    console.log('✅ Site settings updated');

    console.log('🎉 Complete CMS seeding finished successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding CMS:', error);
    process.exit(1);
  }
}

seedCompleteCMS();
