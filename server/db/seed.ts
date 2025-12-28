import { db } from './index';
import * as schema from './schema';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  console.log('🌱 Seeding database...');

  try {
    // Create default admin user
    const hashedPassword = await bcrypt.hash('CowlCady@18', 10);
    
    // Check if admin already exists
    const existingAdmin = db.select().from(schema.adminUsers)
      .where(sql => sql.eq(schema.adminUsers.username, 'pixelbloomadmin'))
      .get();

    if (!existingAdmin) {
      db.insert(schema.adminUsers).values({
        username: 'pixelbloomadmin',
        password: hashedPassword,
        email: 'admin@pixelbloom.com',
        role: 'admin',
        active: true,
      }).run();
      console.log('✅ Admin user created: pixelbloomadmin');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Seed team members
    db.insert(schema.team).values([
      {
        name: 'Alex Morgan',
        role: 'Creative Director',
        bio: 'With over 15 years of experience in creative direction, Alex leads our vision and ensures every project exceeds expectations.',
        photo: '/images/team/alex.jpg',
        linkedin: 'https://linkedin.com/in/alexmorgan',
        twitter: 'https://twitter.com/alexmorgan',
        sortOrder: 1,
        active: true,
      },
      {
        name: 'Sarah Chen',
        role: 'Lead Producer',
        bio: 'Sarah brings technical excellence and production expertise to every project, managing our production pipeline with precision.',
        photo: '/images/team/sarah.jpg',
        linkedin: 'https://linkedin.com/in/sarahchen',
        sortOrder: 2,
        active: true,
      },
      {
        name: 'Marcus Johnson',
        role: 'Head of Strategy',
        bio: 'Marcus combines data-driven insights with creative thinking to develop strategies that drive real business results.',
        photo: '/images/team/marcus.jpg',
        linkedin: 'https://linkedin.com/in/marcusjohnson',
        sortOrder: 3,
        active: true,
      },
    ]).run();

    console.log('✅ Team members seeded');

    // Seed services
    db.insert(schema.services).values([
      {
        title: 'Production',
        slug: 'production',
        description: 'High-end commercial video production, photography, and post-production services that tell your brand\'s story with cinematic quality.',
        icon: 'video',
        features: JSON.stringify([
          'Commercial Video Production',
          'Photography',
          'Post-Production',
          'Motion Graphics',
          'Color Grading',
        ]),
        image: '/images/services/production.jpg',
        active: true,
        sortOrder: 1,
      },
      {
        title: 'Marketing',
        slug: 'marketing',
        description: 'Data-driven digital marketing strategies, social media management, and paid advertising campaigns to grow your audience.',
        icon: 'trending-up',
        features: JSON.stringify([
          'Digital Marketing Strategy',
          'Social Media Management',
          'Paid Advertising',
          'Content Marketing',
          'Analytics & Reporting',
        ]),
        image: '/images/services/marketing.jpg',
        active: true,
        sortOrder: 2,
      },
      {
        title: 'Creative Strategy',
        slug: 'creative-strategy',
        description: 'Brand identity development, creative direction, and campaign planning that positions your brand outside the box.',
        icon: 'lightbulb',
        features: JSON.stringify([
          'Brand Identity Development',
          'Creative Direction',
          'Campaign Planning',
          'Brand Guidelines',
          'Market Positioning',
        ]),
        image: '/images/services/strategy.jpg',
        active: true,
        sortOrder: 3,
      },
      {
        title: 'Digital Experience',
        slug: 'digital-experience',
        description: 'Web design, development, and interactive experiences that convert visitors into loyal customers.',
        icon: 'monitor',
        features: JSON.stringify([
          'Web Design',
          'Web Development',
          'UX/UI Design',
          'Interactive Experiences',
          'E-commerce Solutions',
        ]),
        image: '/images/services/digital.jpg',
        active: true,
        sortOrder: 4,
      },
    ]).run();

    console.log('✅ Services seeded');

    // Seed testimonials
    db.insert(schema.testimonials).values([
      {
        name: 'Sarah Mitchell',
        role: 'CMO',
        company: 'Lumina Fashion',
        content: 'Pixel Bloom transformed our brand identity with their exceptional creative vision. The video campaign they produced exceeded all expectations and drove a 300% increase in engagement.',
        rating: 5,
        photo: '/images/testimonials/sarah.jpg',
        project: 'Lumina Fashion Week Campaign',
        active: true,
        sortOrder: 1,
      },
      {
        name: 'Marcus Chen',
        role: 'Founder & CEO',
        company: 'Quantum X',
        content: 'Working with Pixel Bloom was a game-changer for our product launch. Their strategic approach and production quality helped us make a massive impact in a crowded market.',
        rating: 5,
        photo: '/images/testimonials/marcus.jpg',
        project: 'Quantum X Launch Event',
        active: true,
        sortOrder: 2,
      },
      {
        name: 'Elena Rodriguez',
        role: 'Brand Director',
        company: 'Solstice Lifestyle',
        content: 'The team at Pixel Bloom doesn\'t just execute—they innovate. Their multi-platform campaign captured our brand essence perfectly and resonated with our audience authentically.',
        rating: 5,
        photo: '/images/testimonials/elena.jpg',
        project: 'Solstice Lifestyle Brand Campaign',
        active: true,
        sortOrder: 3,
      },
    ]).run();

    console.log('✅ Testimonials seeded');

    // Seed portfolio items
    db.insert(schema.portfolio).values([
      {
        title: 'Lumina Fashion Week',
        category: 'Video Production',
        description: 'A cinematic campaign showcasing the latest collection with stunning visuals and dynamic storytelling.',
        image: '/images/portfolio/lumina.jpg',
        client: 'Lumina Fashion',
        year: '2025',
        tags: JSON.stringify(['Fashion', 'Video', 'Campaign']),
        featured: true,
        sortOrder: 1,
      },
      {
        title: 'Quantum X Launch',
        category: 'Brand Strategy',
        description: 'Complete brand identity and launch campaign for a revolutionary tech product.',
        image: '/images/portfolio/quantum.jpg',
        client: 'Quantum X',
        year: '2025',
        tags: JSON.stringify(['Tech', 'Branding', 'Launch']),
        featured: true,
        sortOrder: 2,
      },
      {
        title: 'Solstice Lifestyle',
        category: 'Digital Marketing',
        description: 'Multi-platform campaign celebrating authentic moments and diverse stories.',
        image: '/images/portfolio/solstice.jpg',
        client: 'Solstice Lifestyle',
        year: '2024',
        tags: JSON.stringify(['Lifestyle', 'Social Media', 'Campaign']),
        featured: true,
        sortOrder: 3,
      },
    ]).run();

    console.log('✅ Portfolio items seeded');

    // Seed blog posts
    const now = new Date();
    db.insert(schema.blog).values([
      {
        title: 'The Future of Video Marketing in 2025',
        slug: 'future-of-video-marketing-2025',
        excerpt: 'Discover the emerging trends and technologies shaping the future of video marketing.',
        content: `# The Future of Video Marketing in 2025

Video marketing continues to evolve at a rapid pace. Here are the key trends we're seeing:

## 1. Short-Form Content Dominance
Platforms like TikTok and Instagram Reels have proven that short, engaging content wins attention.

## 2. AI-Powered Personalization
Artificial intelligence is enabling brands to create personalized video experiences at scale.

## 3. Interactive Video
Viewers want to engage, not just watch. Interactive elements are becoming essential.

## 4. Vertical Video First
Mobile-first means vertical-first. Design for the platform, not against it.

## Conclusion
The brands that adapt to these trends will thrive in 2025 and beyond.`,
        image: '/images/blog/video-marketing.jpg',
        category: 'Marketing',
        tags: JSON.stringify(['Video', 'Marketing', 'Trends']),
        author: 'Alex Morgan',
        published: true,
        publishedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        title: 'Behind the Scenes: The Tech of Modern Production',
        slug: 'tech-modern-production',
        excerpt: 'An inside look at the cutting-edge technology powering today\'s creative productions.',
        content: `# Behind the Scenes: The Tech of Modern Production

Modern production relies on sophisticated technology. Here's what we use:

## Camera Systems
- RED Komodo 6K for cinematic quality
- Sony FX6 for versatility
- DJI Ronin 4D for stabilized shots

## Post-Production
- DaVinci Resolve for color grading
- Adobe Premiere for editing
- After Effects for motion graphics

## Workflow
Our entire pipeline is cloud-based, enabling real-time collaboration across teams.`,
        image: '/images/blog/production-tech.jpg',
        category: 'Production',
        tags: JSON.stringify(['Production', 'Technology', 'Behind the Scenes']),
        author: 'Sarah Chen',
        published: true,
        publishedAt: new Date(now.getTime() - 22 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        title: 'Why Brand Strategy Comes Before Design',
        slug: 'brand-strategy-before-design',
        excerpt: 'Understanding why strategic thinking must precede creative execution.',
        content: `# Why Brand Strategy Comes Before Design

Great design without strategy is just decoration. Here's why strategy comes first:

## 1. Define Your Purpose
Before you design anything, you need to know why you exist and who you serve.

## 2. Understand Your Audience
Research and insights inform every design decision.

## 3. Position Yourself
Where do you fit in the market? What makes you different?

## 4. Create Guidelines
Strategy creates the framework that design brings to life.

## The Result
When strategy and design work together, you get brands that last.`,
        image: '/images/blog/brand-strategy.jpg',
        category: 'Strategy',
        tags: JSON.stringify(['Strategy', 'Branding', 'Design']),
        author: 'Marcus Johnson',
        published: true,
        publishedAt: new Date(now.getTime() - 40 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]).run();

    console.log('✅ Blog posts seeded');

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run seed if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
