import { pgTable, text, integer, real, boolean, timestamp, serial } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// Users (for customer authentication)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(), // hashed
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  phone: text('phone'),
  role: text('role').default('customer'), // customer, admin
  emailVerified: boolean('email_verified').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Bookings/Appointments
export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  packageId: text('package_id').notNull(), // e.g., "photo-starter"
  packageName: text('package_name').notNull(),
  serviceType: text('service_type').notNull(), // photography, videography, music
  appointmentDate: text('appointment_date').notNull(), // ISO date string
  appointmentTime: text('appointment_time').notNull(), // e.g., "10:00"
  duration: text('duration').notNull(), // e.g., "2 Hours"
  priceGHS: real('price_ghs').notNull(),
  priceUSD: real('price_usd').notNull(),
  currency: text('currency').notNull(), // GHS or USD
  amountPaid: real('amount_paid').notNull(),
  paymentStatus: text('payment_status').default('pending'), // pending, paid, failed, refunded
  paymentReference: text('payment_reference'), // Paystack reference
  paymentMethod: text('payment_method'), // paystack
  status: text('status').default('pending'), // pending, confirmed, cancelled, completed
  customerName: text('customer_name').notNull(),
  customerEmail: text('customer_email').notNull(),
  customerPhone: text('customer_phone'),
  notes: text('notes'),
  adminNotes: text('admin_notes'),
  confirmedAt: timestamp('confirmed_at'),
  cancelledAt: timestamp('cancelled_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Exchange Rates (for currency conversion)
export const exchangeRates = pgTable('exchange_rates', {
  id: serial('id').primaryKey(),
  fromCurrency: text('from_currency').notNull(), // e.g., 'GHS'
  toCurrency: text('to_currency').notNull(), // e.g., 'USD'
  rate: real('rate').notNull(), // e.g., 0.0667 (GHS to USD)
  source: text('source').notNull(), // API source name
  fetchedAt: text('fetched_at').notNull(), // ISO timestamp
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Audio Tracks (for music player)
export const audioTracks = pgTable('audio_tracks', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  artist: text('artist').notNull(),
  album: text('album'),
  duration: integer('duration'), // in seconds
  audioUrl: text('audio_url').notNull(), // URL to audio file
  coverImage: text('cover_image'), // URL to album art
  genre: text('genre'),
  releaseYear: integer('release_year'),
  description: text('description'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  playCount: integer('play_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const availabilitySlots = pgTable('availability_slots', {
  id: serial('id').primaryKey(),
  date: text('date').notNull(), // ISO date string
  timeSlot: text('time_slot').notNull(), // e.g., "10:00"
  serviceType: text('service_type').notNull(), // photography, videography, music, or "all"
  available: boolean('available').default(true),
  maxBookings: integer('max_bookings').default(1),
  currentBookings: integer('current_bookings').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Portfolio Items
export const portfolio = pgTable('portfolio', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  description: text('description'),
  image: text('image'),
  client: text('client'),
  year: text('year'),
  tags: text('tags'), // JSON string array
  featured: boolean('featured').default(false),
  showOnHomepage: boolean('show_on_homepage').default(false),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Team Members
export const team = pgTable('team', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(),
  bio: text('bio'),
  photo: text('photo'),
  linkedin: text('linkedin'),
  twitter: text('twitter'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Blog Posts
export const blog = pgTable('blog', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  excerpt: text('excerpt'),
  content: text('content').notNull(),
  image: text('image'),
  category: text('category'),
  tags: text('tags'), // JSON string array
  author: text('author'),
  published: boolean('published').default(false),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Case Studies
export const caseStudies = pgTable('case_studies', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  client: text('client').notNull(),
  industry: text('industry'),
  challenge: text('challenge'),
  solution: text('solution'),
  results: text('results'),
  image: text('image'),
  images: text('images'), // JSON string array
  testimonial: text('testimonial'),
  testimonialAuthor: text('testimonial_author'),
  testimonialRole: text('testimonial_role'),
  services: text('services'), // JSON string array
  featured: boolean('featured').default(false),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Services
export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  icon: text('icon'),
  features: text('features'), // JSON string array
  image: text('image'),
  active: boolean('active').default(true),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Testimonials
export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role'),
  company: text('company'),
  content: text('content').notNull(),
  rating: integer('rating').default(5),
  photo: text('photo'),
  project: text('project'),
  active: boolean('active').default(true),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Settings
export const settings = pgTable('settings', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value'),
  type: text('type').default('string'), // string, number, boolean, json
  description: text('description'),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Admin Users
export const adminUsers = pgTable('admin_users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(), // hashed
  email: text('email'),
  role: text('role').default('admin'),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Contact Form Submissions
export const contactSubmissions = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  company: text('company'),
  subject: text('subject'),
  budgetRange: text('budget_range'),
  message: text('message').notNull(),
  phone: text('phone'),
  status: text('status').default('new'), // new, read, replied, archived
  createdAt: timestamp('created_at').defaultNow(),
});

// Newsletter Subscribers
export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  status: text('status').default('active'), // active, unsubscribed
  subscribedAt: timestamp('subscribed_at').defaultNow(),
  unsubscribedAt: timestamp('unsubscribed_at'),
});

// Production Services
export const productionServices = pgTable('production_services', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  priceGHS: real('price_ghs').notNull(), // Price in Ghana Cedis
  priceUSD: real('price_usd').notNull(), // Price in US Dollars
  duration: text('duration'), // e.g., "2 hours", "Full day", "Per project"
  description: text('description'),
  associatedService: text('associated_service'), // e.g., "Photography", "Video Production"
  features: text('features'), // JSON string array
  active: boolean('active').default(true),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// CMS TABLES - For managing all website content
// ============================================================================

// Hero Sections
export const heroSections = pgTable('hero_sections', {
  id: serial('id').primaryKey(),
  pageSlug: text('page_slug').notNull().unique(),
  heading: text('heading').notNull(),
  subheading: text('subheading'),
  description: text('description'),
  ctaText: text('cta_text'),
  ctaLink: text('cta_link'),
  backgroundImage: text('background_image'),
  backgroundVideo: text('background_video'),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Page Content Blocks
export const contentBlocks = pgTable('content_blocks', {
  id: serial('id').primaryKey(),
  pageSlug: text('page_slug').notNull(),
  blockType: text('block_type').notNull(), // text, image, video, gallery, cta, features
  heading: text('heading'),
  content: text('content'),
  mediaUrl: text('media_url'),
  mediaUrls: text('media_urls'), // JSON string array for galleries
  ctaText: text('cta_text'),
  ctaLink: text('cta_link'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// FAQ Items
export const faqItems = pgTable('faq_items', {
  id: serial('id').primaryKey(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  category: text('category'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Pricing Plans
export const pricingPlans = pgTable('pricing_plans', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  priceGHS: real('price_ghs').notNull(),
  priceUSD: real('price_usd').notNull(),
  billingPeriod: text('billing_period'), // monthly, yearly, one-time
  features: text('features'), // JSON string array
  highlighted: boolean('highlighted').default(false),
  ctaText: text('cta_text'),
  ctaLink: text('cta_link'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Social Media Links
export const socialLinks = pgTable('social_links', {
  id: serial('id').primaryKey(),
  platform: text('platform').notNull(), // facebook, instagram, twitter, linkedin, youtube
  url: text('url').notNull(),
  icon: text('icon'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Navigation Menu Items
export const menuItems = pgTable('menu_items', {
  id: serial('id').primaryKey(),
  label: text('label').notNull(),
  url: text('url').notNull(),
  parentId: integer('parent_id'),
  sortOrder: integer('sort_order').default(0),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});


// Page Sections
export const pageSections = pgTable('page_sections', {
  id: serial('id').primaryKey(),
  pageSlug: text('page_slug').notNull(),
  sectionKey: text('section_key').notNull(),
  sectionType: text('section_type').notNull(),
  title: text('title'),
  subtitle: text('subtitle'),
  description: text('description'),
  content: text('content'), // JSON for flexible data
  backgroundType: text('background_type').default('none'),
  backgroundValue: text('background_value'),
  isActive: boolean('is_active').default(true),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Site Settings
export const siteSettings = pgTable('site_settings', {
  id: serial('id').primaryKey(),
  settingKey: text('setting_key').notNull().unique(),
  settingValue: text('setting_value'),
  settingType: text('setting_type').default('text'),
  category: text('category').default('general'),
  label: text('label'),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// FAQs
export const faqs = pgTable('faqs', {
  id: serial('id').primaryKey(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  category: text('category'),
  pageSlug: text('page_slug'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Stats
export const stats = pgTable('stats', {
  id: serial('id').primaryKey(),
  label: text('label').notNull(),
  value: text('value').notNull(),
  suffix: text('suffix'),
  iconName: text('icon_name'),
  pageSlug: text('page_slug'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Process Steps
export const processSteps = pgTable('process_steps', {
  id: serial('id').primaryKey(),
  pageSlug: text('page_slug').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  iconName: text('icon_name'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Navigation Items
export const navigationItems = pgTable('navigation_items', {
  id: serial('id').primaryKey(),
  label: text('label').notNull(),
  href: text('href').notNull(),
  parentId: integer('parent_id'),
  iconName: text('icon_name'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Footer Sections
export const footerSections = pgTable('footer_sections', {
  id: serial('id').primaryKey(),
  sectionKey: text('section_key').notNull().unique(),
  title: text('title'),
  content: text('content'), // JSON
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
