import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../../db';
import { users } from '../../db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export const customerAuthRouter = router({
  // Register new customer
  register: publicProcedure
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(8),
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      phone: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // Check if user already exists
      const existing = await db.select().from(users).where(eq(users.email, input.email));
      if (existing) {
        throw new Error('Email already registered');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(input.password, 10);

      // Create user
      const result = await db.insert(users).values({
        email: input.email,
        password: hashedPassword,
        firstName: input.firstName,
        lastName: input.lastName,
        phone: input.phone || null,
        role: 'customer',
      }).returning();

      // Generate JWT token
      const token = jwt.sign(
        { userId: result.id, email: result.email, role: result.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return {
        user: {
          id: result.id,
          email: result.email,
          firstName: result.firstName,
          lastName: result.lastName,
          phone: result.phone,
        },
        token,
      };
    }),

  // Login
  login: publicProcedure
    .input(z.object({
      email: z.string().email(),
      password: z.string(),
    }))
    .mutation(async ({ input }) => {
      // Find user
      const user = await db.select().from(users).where(eq(users.email, input.email));
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Verify password
      const validPassword = await bcrypt.compare(input.password, user.password);
      if (!validPassword) {
        throw new Error('Invalid email or password');
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
        },
        token,
      };
    }),

  // Get current user profile
  me: publicProcedure
    .input(z.object({
      token: z.string(),
    }))
    .query(async ({ input }) => {
      try {
        const decoded = jwt.verify(input.token, JWT_SECRET) as any;
        const user = await db.select().from(users).where(eq(users.id, decoded.userId));
        
        if (!user) {
          throw new Error('User not found');
        }

        return {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          role: user.role,
        };
      } catch (error) {
        throw new Error('Invalid token');
      }
    }),

  // Update profile
  updateProfile: publicProcedure
    .input(z.object({
      token: z.string(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const decoded = jwt.verify(input.token, JWT_SECRET) as any;
      
      const updates: any = {};
      if (input.firstName) updates.firstName = input.firstName;
      if (input.lastName) updates.lastName = input.lastName;
      if (input.phone !== undefined) updates.phone = input.phone;

      const result = await db.update(users)
        .set(updates)
        .where(eq(users.id, decoded.userId))
        .returning()
        ;

      return {
        id: result.id,
        email: result.email,
        firstName: result.firstName,
        lastName: result.lastName,
        phone: result.phone,
      };
    }),
});
