import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../../db';
import { siteSettings } from '../../db/schema';
import { eq } from 'drizzle-orm';

export const settingsRouter = router({
  // Get setting by key
  getByKey: publicProcedure
    .input(z.object({
      key: z.string(),
    }))
    .query(async ({ input }) => {
      const setting = await db.select()
        .from(siteSettings)
        .where(eq(siteSettings.settingKey, input.key))
        ;

      return setting || null;
    }),

  // Get all settings
  getAll: publicProcedure
    .query(async () => {
      const settings = await db.select()
        .from(siteSettings)
        ;

      return settings;
    }),

  // Upsert (create or update) a setting
  upsert: publicProcedure
    .input(z.object({
      key: z.string(),
      value: z.string(),
      type: z.string().optional(),
      description: z.string().optional(),
      category: z.string().optional(),
      label: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // Check if setting exists
      const existing = await db.select()
        .from(siteSettings)
        .where(eq(siteSettings.settingKey, input.key))
        ;

      if (existing) {
        // Update existing setting
        const updated = await db.update(siteSettings)
          .set({
            settingValue: input.value,
            settingType: input.type || existing.settingType,
            description: input.description || existing.description,
            category: input.category || existing.category,
            label: input.label || existing.label,
            updatedAt: new Date().toISOString(),
          })
          .where(eq(siteSettings.settingKey, input.key))
          .returning()
          ;

        return updated;
      } else {
        // Create new setting
        const created = await db.insert(siteSettings)
          .values({
            settingKey: input.key,
            settingValue: input.value,
            settingType: input.type || 'text',
            description: input.description,
            category: input.category || 'general',
            label: input.label || input.key,
          })
          .returning()
          ;

        return created;
      }
    }),

  // Delete a setting
  delete: publicProcedure
    .input(z.object({
      key: z.string(),
    }))
    .mutation(async ({ input }) => {
      await db.delete(siteSettings)
        .where(eq(siteSettings.settingKey, input.key));

      return { success: true };
    }),
});
