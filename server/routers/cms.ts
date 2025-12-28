import { z } from 'zod';
import { publicProcedure, adminProcedure, router } from '../trpc/trpc.js';
import { db } from '../db/index.js';
import { 
  heroSections, 
  pageSections, 
  siteSettings, 
  faqs, 
  stats, 
  processSteps,
  navigationItems,
  footerSections,
  socialLinks
} from '../db/schema.js';
import { eq, and, desc } from 'drizzle-orm';

// ============================================================================
// HERO SECTIONS
// ============================================================================

const heroSectionSchema = z.object({
  pageSlug: z.string(),
  heading: z.string(),
  subheading: z.string().optional(),
  description: z.string().optional(),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
  backgroundType: z.string().optional(),
  backgroundValue: z.string().optional(),
  mediaUrl: z.string().optional(),
  isActive: z.boolean().optional(),
});

export const cmsRouter = router({
  // Hero Sections
  getHeroSection: publicProcedure
    .input(z.object({ pageSlug: z.string() }))
    .query(async ({ input }) => {
      const result = await db
        .select()
        .from(heroSections)
        .where(eq(heroSections.pageSlug, input.pageSlug))
        .limit(1);
      return result[0] || null;
    }),

  getAllHeroSections: adminProcedure.query(async () => {
    return await db.select().from(heroSections).orderBy(heroSections.pageSlug);
  }),

  createHeroSection: adminProcedure
    .input(heroSectionSchema)
    .mutation(async ({ input }) => {
      const result = await db.insert(heroSections).values(input).returning();
      return result[0];
    }),

  updateHeroSection: adminProcedure
    .input(z.object({
      pageSlug: z.string(),
      data: heroSectionSchema.partial(),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(heroSections)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(heroSections.pageSlug, input.pageSlug))
        .returning();
      return result[0];
    }),

  deleteHeroSection: adminProcedure
    .input(z.object({ pageSlug: z.string() }))
    .mutation(async ({ input }) => {
      await db.delete(heroSections).where(eq(heroSections.pageSlug, input.pageSlug));
      return { success: true };
    }),

  // ============================================================================
  // PAGE SECTIONS
  // ============================================================================

  getPageSections: publicProcedure
    .input(z.object({ pageSlug: z.string() }))
    .query(async ({ input }) => {
      return await db
        .select()
        .from(pageSections)
        .where(and(
          eq(pageSections.pageSlug, input.pageSlug),
          eq(pageSections.isActive, true)
        ))
        .orderBy(pageSections.sortOrder);
    }),

  getPageSection: publicProcedure
    .input(z.object({ pageSlug: z.string(), sectionKey: z.string() }))
    .query(async ({ input }) => {
      const result = await db
        .select()
        .from(pageSections)
        .where(and(
          eq(pageSections.pageSlug, input.pageSlug),
          eq(pageSections.sectionKey, input.sectionKey)
        ))
        .limit(1);
      return result[0] || null;
    }),

  getAllPageSections: adminProcedure.query(async () => {
    return await db.select().from(pageSections).orderBy(pageSections.pageSlug, pageSections.sortOrder);
  }),

  createPageSection: adminProcedure
    .input(z.object({
      pageSlug: z.string(),
      sectionKey: z.string(),
      sectionType: z.string(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      description: z.string().optional(),
      content: z.string().optional(),
      backgroundType: z.string().optional(),
      backgroundValue: z.string().optional(),
      isActive: z.boolean().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(pageSections).values(input).returning();
      return result[0];
    }),

  updatePageSection: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        subtitle: z.string().optional(),
        description: z.string().optional(),
        content: z.string().optional(),
        backgroundType: z.string().optional(),
        backgroundValue: z.string().optional(),
        isActive: z.boolean().optional(),
        sortOrder: z.number().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(pageSections)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(pageSections.id, input.id))
        .returning();
      return result[0];
    }),

  deletePageSection: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(pageSections).where(eq(pageSections.id, input.id));
      return { success: true };
    }),

  // ============================================================================
  // SITE SETTINGS
  // ============================================================================

  getSiteSettings: publicProcedure.query(async () => {
    return await db.select().from(siteSettings);
  }),

  getSiteSetting: publicProcedure
    .input(z.object({ key: z.string() }))
    .query(async ({ input }) => {
      const result = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.settingKey, input.key))
        .limit(1);
      return result[0] || null;
    }),

  updateSiteSetting: adminProcedure
    .input(z.object({
      key: z.string(),
      value: z.string(),
    }))
    .mutation(async ({ input }) => {
      const existing = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.settingKey, input.key))
        .limit(1);

      if (existing.length > 0) {
        const result = await db
          .update(siteSettings)
          .set({ 
            settingValue: input.value,
            updatedAt: new Date().toISOString()
          })
          .where(eq(siteSettings.settingKey, input.key))
          .returning();
        return result[0];
      } else {
        const result = await db
          .insert(siteSettings)
          .values({
            settingKey: input.key,
            settingValue: input.value,
          })
          .returning();
        return result[0];
      }
    }),

  // ============================================================================
  // FAQs
  // ============================================================================

  getFAQs: publicProcedure
    .input(z.object({ pageSlug: z.string().optional() }))
    .query(async ({ input }) => {
      if (input.pageSlug) {
        return await db
          .select()
          .from(faqs)
          .where(and(
            eq(faqs.pageSlug, input.pageSlug),
            eq(faqs.isActive, true)
          ))
          .orderBy(faqs.sortOrder);
      }
      return await db
        .select()
        .from(faqs)
        .where(eq(faqs.isActive, true))
        .orderBy(faqs.sortOrder);
    }),

  getAllFAQs: adminProcedure.query(async () => {
    return await db.select().from(faqs).orderBy(faqs.sortOrder);
  }),

  createFAQ: adminProcedure
    .input(z.object({
      question: z.string(),
      answer: z.string(),
      category: z.string().optional(),
      pageSlug: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(faqs).values(input).returning();
      return result[0];
    }),

  updateFAQ: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        question: z.string().optional(),
        answer: z.string().optional(),
        category: z.string().optional(),
        pageSlug: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(faqs)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(faqs.id, input.id))
        .returning();
      return result[0];
    }),

  deleteFAQ: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(faqs).where(eq(faqs.id, input.id));
      return { success: true };
    }),

  // ============================================================================
  // STATS
  // ============================================================================

  getStats: publicProcedure
    .input(z.object({ pageSlug: z.string().optional() }))
    .query(async ({ input }) => {
      if (input.pageSlug) {
        return await db
          .select()
          .from(stats)
          .where(and(
            eq(stats.pageSlug, input.pageSlug),
            eq(stats.isActive, true)
          ))
          .orderBy(stats.sortOrder);
      }
      return await db
        .select()
        .from(stats)
        .where(eq(stats.isActive, true))
        .orderBy(stats.sortOrder);
    }),

  getAllStats: adminProcedure.query(async () => {
    return await db.select().from(stats).orderBy(stats.sortOrder);
  }),

  createStat: adminProcedure
    .input(z.object({
      label: z.string(),
      value: z.string(),
      suffix: z.string().optional(),
      iconName: z.string().optional(),
      pageSlug: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(stats).values(input).returning();
      return result[0];
    }),

  updateStat: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        label: z.string().optional(),
        value: z.string().optional(),
        suffix: z.string().optional(),
        iconName: z.string().optional(),
        pageSlug: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(stats)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(stats.id, input.id))
        .returning();
      return result[0];
    }),

  deleteStat: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(stats).where(eq(stats.id, input.id));
      return { success: true };
    }),

  // ============================================================================
  // PROCESS STEPS
  // ============================================================================

  getProcessSteps: publicProcedure
    .input(z.object({ pageSlug: z.string() }))
    .query(async ({ input }) => {
      return await db
        .select()
        .from(processSteps)
        .where(and(
          eq(processSteps.pageSlug, input.pageSlug),
          eq(processSteps.isActive, true)
        ))
        .orderBy(processSteps.sortOrder);
    }),

  getAllProcessSteps: adminProcedure.query(async () => {
    return await db.select().from(processSteps).orderBy(processSteps.pageSlug, processSteps.sortOrder);
  }),

  createProcessStep: adminProcedure
    .input(z.object({
      pageSlug: z.string(),
      title: z.string(),
      description: z.string().optional(),
      iconName: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(processSteps).values(input).returning();
      return result[0];
    }),

  updateProcessStep: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        iconName: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(processSteps)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(processSteps.id, input.id))
        .returning();
      return result[0];
    }),

  deleteProcessStep: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(processSteps).where(eq(processSteps.id, input.id));
      return { success: true };
    }),

  // ============================================================================
  // NAVIGATION ITEMS
  // ============================================================================

  getNavigationItems: publicProcedure.query(async () => {
    return await db
      .select()
      .from(navigationItems)
      .where(eq(navigationItems.isActive, true))
      .orderBy(navigationItems.sortOrder);
  }),

  getAllNavigationItems: adminProcedure.query(async () => {
    return await db.select().from(navigationItems).orderBy(navigationItems.sortOrder);
  }),

  createNavigationItem: adminProcedure
    .input(z.object({
      label: z.string(),
      href: z.string(),
      parentId: z.number().optional(),
      iconName: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(navigationItems).values(input).returning();
      return result[0];
    }),

  updateNavigationItem: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        label: z.string().optional(),
        href: z.string().optional(),
        parentId: z.number().optional(),
        iconName: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(navigationItems)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(navigationItems.id, input.id))
        .returning();
      return result[0];
    }),

  deleteNavigationItem: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(navigationItems).where(eq(navigationItems.id, input.id));
      return { success: true };
    }),

  // ============================================================================
  // SOCIAL LINKS
  // ============================================================================

  getSocialLinks: publicProcedure.query(async () => {
    return await db
      .select()
      .from(socialLinks)
      .where(eq(socialLinks.isActive, true))
      .orderBy(socialLinks.sortOrder);
  }),

  getAllSocialLinks: adminProcedure.query(async () => {
    return await db.select().from(socialLinks).orderBy(socialLinks.sortOrder);
  }),

  createSocialLink: adminProcedure
    .input(z.object({
      platform: z.string(),
      url: z.string(),
      iconName: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await db.insert(socialLinks).values(input).returning();
      return result[0];
    }),

  updateSocialLink: adminProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        platform: z.string().optional(),
        url: z.string().optional(),
        iconName: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(socialLinks)
        .set({ ...input.data, updatedAt: new Date().toISOString() })
        .where(eq(socialLinks.id, input.id))
        .returning();
      return result[0];
    }),

  deleteSocialLink: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(socialLinks).where(eq(socialLinks.id, input.id));
      return { success: true };
    }),
});
