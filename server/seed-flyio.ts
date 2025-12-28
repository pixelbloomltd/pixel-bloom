import { db } from './db/index';
import { team, portfolio, testimonials, services, settings } from './db/schema';

console.log('🌱 Seeding Fly.io PostgreSQL database with production data...\n');

async function seed() {
  try {
    // Seed Team Members
    console.log('👥 Seeding team members...');
    await db.insert(team).values([
      {
        name: "Gilbert Allotey",
        role: "Chief Executive Officer",
        bio: "Leading Pixel Bloom with a vision to transform African storytelling and establish Ghanaian creativity on the global stage.",
        sortOrder: 1,
        active: true,
      },
      {
        name: "Emmanuel Adjei",
        role: "Creative Manager",
        bio: "Driving creative excellence across all projects, ensuring every piece of work reflects our commitment to innovative storytelling.",
        sortOrder: 2,
        active: true,
      }
    ]).onConflictDoNothing();
    console.log('✅ Team members seeded\n');

    // Seed Portfolio Items
    console.log('🎨 Seeding portfolio items...');
    await db.insert(portfolio).values([
      {
        title: "Waterfall Fashion Editorial",
        category: "Photography",
        description: "Stunning fashion photography featuring model in elegant black attire at a dramatic waterfall location.",
        image: "/images/photography-featured-1.jpg",
        client: "Fashion Editorial",
        year: "2024",
        featured: true,
        sortOrder: 1,
        showOnHomepage: true,
      },
      {
        title: "Intimate Waterfall Portrait",
        category: "Photography",
        description: "Captivating portrait photography capturing raw emotion and beauty against cascading waterfall backdrop.",
        image: "/images/photography-featured-2.jpg",
        client: "Portrait Session",
        year: "2024",
        featured: false,
        sortOrder: 2,
        showOnHomepage: true,
      },
      {
        title: "Nature & Fashion Fusion",
        category: "Photography",
        description: "Waterfall photography blending natural elements with contemporary style.",
        image: "/images/photography-featured-3.jpg",
        client: "Fashion Campaign",
        year: "2024",
        featured: false,
        sortOrder: 3,
        showOnHomepage: true,
      },
      {
        title: "Elegant Waterfall Pose",
        category: "Photography",
        description: "Professional fashion photography showcasing elegant poses and styling in natural waterfall setting.",
        image: "/images/photography-featured-4.jpg",
        client: "Editorial Shoot",
        year: "2024",
        featured: false,
        sortOrder: 4,
        showOnHomepage: true,
      },
      {
        title: "Quantum X Launch",
        category: "Brand Strategy",
        description: "Complete brand identity and launch campaign for a revolutionary tech product.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
        client: "Quantum X",
        year: "2025",
        featured: false,
        sortOrder: 5,
        showOnHomepage: false,
      },
      {
        title: "Solstice Lifestyle",
        category: "Digital Marketing",
        description: "Multi-platform campaign celebrating authentic moments and diverse stories.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop",
        client: "Solstice Lifestyle",
        year: "2024",
        featured: false,
        sortOrder: 6,
        showOnHomepage: false,
      }
    ]).onConflictDoNothing();
    console.log('✅ Portfolio items seeded\n');

    console.log('🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
