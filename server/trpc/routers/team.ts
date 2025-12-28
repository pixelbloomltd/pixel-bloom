import { router, publicProcedure, adminProcedure } from '../trpc';
import { z } from 'zod';
import { team } from '../../db/schema';
import { eq, asc } from 'drizzle-orm';

export const teamRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select()
      .from(team)
      .where(eq(team.active, true))
      .orderBy(asc(team.sortOrder));
    return result;
  }),

  getAllAdmin: adminProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select()
      .from(team)
      .orderBy(asc(team.sortOrder));
    return result;
  }),

  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db
        .select()
        .from(team)
        .where(eq(team.id, input.id));
      
      return result[0] || null;
    }),

  create: adminProcedure
    .input(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        bio: z.string().optional(),
        photo: z.string().optional(),
        linkedin: z.string().optional(),
        twitter: z.string().optional(),
        sortOrder: z.number().optional(),
        active: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const result = await ctx.db.insert(team).values(input).returning({ id: team.id });
      return { id: result[0].id };
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        role: z.string().min(1).optional(),
        bio: z.string().optional(),
        photo: z.string().optional(),
        linkedin: z.string().optional(),
        twitter: z.string().optional(),
        sortOrder: z.number().optional(),
        active: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      
      await ctx.db
        .update(team)
        .set(data)
        .where(eq(team.id, id));

      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(team).where(eq(team.id, input.id));
      return { success: true };
    }),
});
