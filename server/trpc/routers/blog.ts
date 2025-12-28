import { router, publicProcedure, adminProcedure } from '../trpc';
import { z } from 'zod';
import { blog } from '../../db/schema';
import { eq, desc, and } from 'drizzle-orm';

export const blogRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const posts = ctx.db
      .select()
      .from(blog)
      .where(eq(blog.published, true))
      .orderBy(desc(blog.publishedAt))
      ;
    
    return posts.map(post => ({
      ...post,
      tags: post.tags ? JSON.parse(post.tags) : []
    }));
  }),

  getAllAdmin: adminProcedure.query(async ({ ctx }) => {
    const posts = ctx.db
      .select()
      .from(blog)
      .orderBy(desc(blog.createdAt))
      ;
    
    return posts.map(post => ({
      ...post,
      tags: post.tags ? JSON.parse(post.tags) : []
    }));
  }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const post = ctx.db
        .select()
        .from(blog)
        .where(and(eq(blog.slug, input.slug), eq(blog.published, true)))
        ;
      
      if (!post) return null;
      
      return {
        ...post,
        tags: post.tags ? JSON.parse(post.tags) : []
      };
    }),

  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      const post = ctx.db
        .select()
        .from(blog)
        .where(eq(blog.id, input.id))
        ;
      
      if (!post) return null;
      
      return {
        ...post,
        tags: post.tags ? JSON.parse(post.tags) : []
      };
    }),

  create: adminProcedure
    .input(
      z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        excerpt: z.string().optional(),
        content: z.string().min(1),
        image: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        author: z.string().optional(),
        published: z.boolean().optional(),
        publishedAt: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const result = ctx.db.insert(blog).values({
        ...input,
        tags: input.tags ? JSON.stringify(input.tags) : null,
      });

      return { id: result[0]?.id || 0 };
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        excerpt: z.string().optional(),
        content: z.string().min(1).optional(),
        image: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        author: z.string().optional(),
        published: z.boolean().optional(),
        publishedAt: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      
      ctx.db
        .update(blog)
        .set({
          ...data,
          tags: data.tags ? JSON.stringify(data.tags) : undefined,
        })
        .where(eq(blog.id, id))
        ;

      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      ctx.db.delete(blog).where(eq(blog.id, input.id));
      return { success: true };
    }),
});
