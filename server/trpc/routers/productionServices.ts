import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { db } from '../../db';
import { productionServices } from '../../db/schema';
import { eq, desc } from 'drizzle-orm';

export const productionServicesRouter = router({
  // Get all production services (public)
  getAll: publicProcedure
    .input(z.object({
      associatedService: z.string().optional(),
      activeOnly: z.boolean().optional().default(true),
    }).optional())
    .query(async ({ input }) => {
      let query = db.select().from(productionServices);
      
      if (input?.activeOnly) {
        query = query.where(eq(productionServices.active, true)) as any;
      }
      
      const services = await query.orderBy(desc(productionServices.sortOrder));
      
      // Filter by associated service if provided
      if (input?.associatedService) {
        return services.filter(s => s.associatedService === input.associatedService);
      }
      
      return services;
    }),

  // Get single production service by ID (public)
  getById: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      const service = await db.select()
        .from(productionServices)
        .where(eq(productionServices.id, input))
        .limit(1);
      
      return service[0] || null;
    }),

  // Create production service (protected)
  create: adminProcedure
    .input(z.object({
      name: z.string().min(1, 'Name is required'),
      price: z.number().min(0, 'Price must be positive'),
      currency: z.string().default('USD'),
      duration: z.string().optional(),
      description: z.string().optional(),
      associatedService: z.string().optional(),
      features: z.array(z.string()).optional(),
      active: z.boolean().default(true),
      sortOrder: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      const featuresJson = input.features ? JSON.stringify(input.features) : null;
      
      const result = await db.insert(productionServices).values({
        name: input.name,
        price: input.price,
        currency: input.currency,
        duration: input.duration || null,
        description: input.description || null,
        associatedService: input.associatedService || null,
        features: featuresJson,
        active: input.active ? 1 : 0,
        sortOrder: input.sortOrder,
      }).returning();
      
      return result[0];
    }),

  // Update production service (protected)
  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1, 'Name is required').optional(),
      price: z.number().min(0, 'Price must be positive').optional(),
      currency: z.string().optional(),
      duration: z.string().optional(),
      description: z.string().optional(),
      associatedService: z.string().optional(),
      features: z.array(z.string()).optional(),
      active: z.boolean().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, features, active, ...rest } = input;
      
      const updateData: any = { ...rest };
      
      if (features !== undefined) {
        updateData.features = JSON.stringify(features);
      }
      
      if (active !== undefined) {
        updateData.active = active ? 1 : 0;
      }
      
      updateData.updatedAt = new Date().toISOString();
      
      const result = await db.update(productionServices)
        .set(updateData)
        .where(eq(productionServices.id, id))
        .returning();
      
      return result[0];
    }),

  // Delete production service (protected)
  delete: adminProcedure
    .input(z.number())
    .mutation(async ({ input }) => {
      await db.delete(productionServices)
        .where(eq(productionServices.id, input));
      
      return { success: true };
    }),

  // Get services grouped by associated service (public)
  getGrouped: publicProcedure
    .query(async () => {
      const services = await db.select()
        .from(productionServices)
        .where(eq(productionServices.active, true))
        .orderBy(desc(productionServices.sortOrder));
      
      // Group by associated service
      const grouped: Record<string, typeof services> = {};
      
      services.forEach(service => {
        const key = service.associatedService || 'Other';
        if (!grouped[key]) {
          grouped[key] = [];
        }
        grouped[key].push(service);
      });
      
      return grouped;
    }),
});
