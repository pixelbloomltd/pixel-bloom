import { router, publicProcedure, adminProcedure } from '../trpc';
import { z } from 'zod';
import { portfolio } from '../../db/schema';
import { eq, desc } from 'drizzle-orm';

export const portfolioRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select()
      .from(portfolio)
      .orderBy(desc(portfolio.sortOrder), desc(portfolio.createdAt));
    return result;
  }),

  getFeatured: publicProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select()
      .from(portfolio)
      .where(eq(portfolio.featured, true))
      .orderBy(desc(portfolio.sortOrder))
      .limit(6);
    return result;
  }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db
        .select()
        .from(portfolio)
        .where(eq(portfolio.id, input.id));
      
      return result[0] || null;
    }),

  create: adminProcedure
    .input(
      z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        description: z.string().optional(),
        image: z.string().optional(),
        client: z.string().optional(),
        year: z.string().optional(),
        tags: z.array(z.string()).optional(),
        featured: z.boolean().optional(),
        showOnHomepage: z.boolean().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const result = await ctx.db.insert(portfolio).values({
        ...input,
        tags: input.tags ? JSON.stringify(input.tags) : null,
      }).returning({ id: portfolio.id });

      return { id: result[0].id };
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        category: z.string().min(1).optional(),
        description: z.string().optional(),
        image: z.string().optional(),
        client: z.string().optional(),
        year: z.string().optional(),
        tags: z.array(z.string()).optional(),
        featured: z.boolean().optional(),
        showOnHomepage: z.boolean().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      
      await ctx.db
        .update(portfolio)
        .set({
          ...data,
          tags: data.tags ? JSON.stringify(data.tags) : undefined,
        })
        .where(eq(portfolio.id, id));

      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(portfolio).where(eq(portfolio.id, input.id));
      return { success: true };
    }),
});
