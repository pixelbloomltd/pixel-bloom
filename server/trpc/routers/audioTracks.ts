import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { db } from '../../db';
import { audioTracks } from '../../db/schema';
import { eq, desc, asc } from 'drizzle-orm';

export const audioTracksRouter = router({
  // Get all active tracks (public)
  getAll: publicProcedure.query(async () => {
    const tracks = await db
      .select()
      .from(audioTracks)
      .where(eq(audioTracks.isActive, true))
      .orderBy(asc(audioTracks.sortOrder));
    return tracks;
  }),

  // Get track by ID (public)
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const track = await db
        .select()
        .from(audioTracks)
        .where(eq(audioTracks.id, input.id))
        .limit(1);
      return track[0] || null;
    }),

  // Increment play count (public)
  incrementPlayCount: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const track = await db
        .select()
        .from(audioTracks)
        .where(eq(audioTracks.id, input.id))
        .limit(1);

      if (track[0]) {
        await db
          .update(audioTracks)
          .set({ playCount: (track[0].playCount || 0) + 1 })
          .where(eq(audioTracks.id, input.id));
      }

      return { success: true };
    }),

  // Admin: Get all tracks (including inactive)
  getAllAdmin: adminProcedure.query(async () => {
    const tracks = await db
      .select()
      .from(audioTracks)
      .orderBy(asc(audioTracks.sortOrder));
    return tracks;
  }),

  // Admin: Create track
  create: adminProcedure
    .input(
      z.object({
        title: z.string().min(1),
        artist: z.string().min(1),
        album: z.string().optional(),
        duration: z.number().optional(),
        audioUrl: z.string().url(),
        coverImage: z.string().url().optional(),
        genre: z.string().optional(),
        releaseYear: z.number().optional(),
        description: z.string().optional(),
        sortOrder: z.number().default(0),
        isActive: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      const result = await db.insert(audioTracks).values({
        title: input.title,
        artist: input.artist,
        album: input.album,
        duration: input.duration,
        audioUrl: input.audioUrl,
        coverImage: input.coverImage,
        genre: input.genre,
        releaseYear: input.releaseYear,
        description: input.description,
        sortOrder: input.sortOrder,
        isActive: input.isActive ? 1 : 0,
      });

      return { success: true, id: result[0]?.id || 0 };
    }),

  // Admin: Update track
  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1),
        artist: z.string().min(1),
        album: z.string().optional(),
        duration: z.number().optional(),
        audioUrl: z.string().url(),
        coverImage: z.string().url().optional(),
        genre: z.string().optional(),
        releaseYear: z.number().optional(),
        description: z.string().optional(),
        sortOrder: z.number(),
        isActive: z.boolean(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await db
        .update(audioTracks)
        .set({
          ...data,
          isActive: data.isActive ? 1 : 0,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(audioTracks.id, id));

      return { success: true };
    }),

  // Admin: Delete track
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(audioTracks).where(eq(audioTracks.id, input.id));
      return { success: true };
    }),

  // Admin: Reorder tracks
  reorder: adminProcedure
    .input(
      z.object({
        trackIds: z.array(z.number()),
      })
    )
    .mutation(async ({ input }) => {
      // Update sort order for each track
      for (let i = 0; i < input.trackIds.length; i++) {
        await db
          .update(audioTracks)
          .set({ sortOrder: i })
          .where(eq(audioTracks.id, input.trackIds[i]));
      }

      return { success: true };
    }),
});
