import { z } from 'zod';
import { router, publicProcedure } from '../trpc';
import { db } from '../../db';
import { contactSubmissions } from '../../db/schema';

export const contactRouter = router({
  // Submit contact form
  submit: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      email: z.string().email(),
      company: z.string().optional(),
      subject: z.string().optional(),
      budgetRange: z.string().optional(),
      message: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      const [contact] = await db.insert(contactSubmissions).values({
        name: input.name,
        email: input.email,
        company: input.company || null,
        subject: input.subject || null,
        budgetRange: input.budgetRange || null,
        message: input.message,
        createdAt: new Date().toISOString(),
      }).returning();

      return { success: true, contact };
    }),

  // Get all contact submissions (admin only)
  getAll: publicProcedure
    .query(async () => {
      const allContacts = await db.select().from(contactSubmissions);
      return allContacts;
    }),
});
