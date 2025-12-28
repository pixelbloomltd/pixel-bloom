import { router, publicProcedure, adminProcedure } from '../trpc';
import { z } from 'zod';
import { testimonials } from '../../db/schema';
import { eq, desc } from 'drizzle-orm';

export const testimonialsRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db
      .select()
      .from(testimonials)
      .where(eq(testimonials.active, true))
      .orderBy(desc(testimonials.sortOrder))
      ;
  }),

  getAllAdmin: adminProcedure.query(async ({ ctx }) => {
    return ctx.db
      .select()
      .from(testimonials)
      .orderBy(desc(testimonials.sortOrder))
      ;
  }),

  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      const item = ctx.db
        .select()
        .from(testimonials)
        .where(eq(testimonials.id, input.id))
        ;
      
      return item || null;
    }),

  create: adminProcedure
    .input(
      z.object({
        name: z.string().min(1),
        role: z.string().optional(),
        company: z.string().optional(),
        content: z.string().min(1),
        rating: z.number().min(1).max(5).optional(),
        photo: z.string().optional(),
        project: z.string().optional(),
        active: z.boolean().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const result = ctx.db.insert(testimonials).values(input);
      return { id: result[0]?.id || 0 };
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        role: z.string().optional(),
        company: z.string().optional(),
        content: z.string().min(1).optional(),
        rating: z.number().min(1).max(5).optional(),
        photo: z.string().optional(),
        project: z.string().optional(),
        active: z.boolean().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      
      ctx.db
        .update(testimonials)
        .set(data)
        .where(eq(testimonials.id, id))
        ;

      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      ctx.db.delete(testimonials).where(eq(testimonials.id, input.id));
      return { success: true };
    }),
});
