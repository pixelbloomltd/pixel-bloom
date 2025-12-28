import { z } from 'zod';
import { router, publicProcedure } from '../trpc';
import { db } from '../../db';
import { newsletterSubscribers } from '../../db/schema';

export const newsletterRouter = router({
  // Subscribe to newsletter
  subscribe: publicProcedure
    .input(z.object({
      email: z.string().email(),
    }))
    .mutation(async ({ input }) => {
      // Check if already subscribed
      const existing = await db.select().from(newsletterSubscribers);
      
      if (existing.length > 0) {
        return { success: true, message: 'Already subscribed!' };
      }

      const [subscriber] = await db.insert(newsletterSubscribers).values({
        email: input.email,
        subscribedAt: new Date().toISOString(),
      }).returning();

      return { success: true, subscriber };
    }),

  // Get all subscribers (admin only)
  getAll: publicProcedure
    .query(async () => {
      const allSubscribers = await db.select().from(newsletterSubscribers);
      return allSubscribers;
    }),
});
