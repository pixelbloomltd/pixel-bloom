import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../../db';
import { bookings, availabilitySlots, users } from '../../db/schema';
import { eq, and, gte, sql } from 'drizzle-orm';
import jwt from 'jsonwebtoken';
import { sendBookingNotification, sendBookingConfirmation } from '../../services/emailService';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export const bookingsRouter = router({
  // Get available time slots for a specific date and service
  getAvailableSlots: publicProcedure
    .input(z.object({
      date: z.string(), // ISO date string
      serviceType: z.string(), // photography, videography, music
    }))
    .query(async ({ input }) => {
      const { date, serviceType } = input;
      
      // Default time slots (9 AM to 6 PM, hourly)
      const defaultSlots = [
        '09:00', '10:00', '11:00', '12:00', 
        '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
      ];

      // Check existing bookings for this date and service
      const existingBookings = await db.select()
        .from(bookings)
        .where(
          and(
            eq(bookings.appointmentDate, date),
            eq(bookings.serviceType, serviceType),
            eq(bookings.status, 'confirmed')
          )
        )
        ;

      // Filter out booked slots
      const bookedTimes = existingBookings.map(b => b.appointmentTime);
      const availableSlots = defaultSlots.filter(slot => !bookedTimes.includes(slot));

      return availableSlots.map(time => ({
        time,
        available: true,
      }));
    }),

  // Create a new booking
  createBooking: publicProcedure
    .input(z.object({
      token: z.string().optional(),
      packageId: z.string(),
      packageName: z.string(),
      serviceType: z.string(),
      appointmentDate: z.string(),
      appointmentTime: z.string(),
      duration: z.string(),
      priceGHS: z.number(),
      priceUSD: z.number(),
      currency: z.string(),
      amountPaid: z.number(),
      customerName: z.string(),
      customerEmail: z.string(),
      customerPhone: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      let userId: number | null = null;

      // If user is logged in, get their ID
      if (input.token) {
        try {
          const decoded = jwt.verify(input.token, JWT_SECRET) as any;
          userId = decoded.userId;
        } catch (error) {
          // Token invalid, proceed as guest
        }
      }

      // Create booking
      const result = await db.insert(bookings).values({
        userId,
        packageId: input.packageId,
        packageName: input.packageName,
        serviceType: input.serviceType,
        appointmentDate: input.appointmentDate,
        appointmentTime: input.appointmentTime,
        duration: input.duration,
        priceGHS: input.priceGHS,
        priceUSD: input.priceUSD,
        currency: input.currency,
        amountPaid: input.amountPaid,
        paymentStatus: 'pending',
        status: 'pending',
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone || null,
        notes: input.notes || null,
      }).returning();

      return result;
    }),

  // Update booking payment status (called after Paystack payment)
  updatePaymentStatus: publicProcedure
    .input(z.object({
      bookingId: z.number(),
      paymentReference: z.string(),
      paymentStatus: z.string(), // paid, failed
    }))
    .mutation(async ({ input }) => {
      const updates: any = {
        paymentStatus: input.paymentStatus,
        paymentReference: input.paymentReference,
        paymentMethod: 'paystack',
      };

      // If payment successful, confirm the booking
      if (input.paymentStatus === 'paid') {
        updates.status = 'confirmed';
        updates.confirmedAt = new Date().toISOString();
      }

      const result = await db.update(bookings)
        .set(updates)
        .where(eq(bookings.id, input.bookingId))
        .returning()
        ;

      // Send email notifications if payment was successful
      if (input.paymentStatus === 'paid' && result) {
        // Send notification to admin
        sendBookingNotification({
          id: result.id,
          customerName: result.customerName,
          customerEmail: result.customerEmail,
          customerPhone: result.customerPhone || undefined,
          packageName: result.packageName,
          serviceType: result.serviceType,
          appointmentDate: result.appointmentDate,
          appointmentTime: result.appointmentTime,
          duration: result.duration,
          amountPaid: result.amountPaid,
          currency: result.currency,
          notes: result.notes || undefined,
          paymentReference: result.paymentReference || undefined,
        }).catch(err => console.error('Failed to send admin notification:', err));

        // Send confirmation to customer
        sendBookingConfirmation({
          customerName: result.customerName,
          customerEmail: result.customerEmail,
          packageName: result.packageName,
          appointmentDate: result.appointmentDate,
          appointmentTime: result.appointmentTime,
          duration: result.duration,
          amountPaid: result.amountPaid,
          currency: result.currency,
          paymentReference: result.paymentReference || undefined,
        }).catch(err => console.error('Failed to send customer confirmation:', err));
      }

      return result;
    }),

  // Get user's bookings
  getUserBookings: publicProcedure
    .input(z.object({
      token: z.string(),
    }))
    .query(async ({ input }) => {
      const decoded = jwt.verify(input.token, JWT_SECRET) as any;
      
      const userBookings = await db.select()
        .from(bookings)
        .where(eq(bookings.userId, decoded.userId))
        .orderBy(sql`${bookings.appointmentDate} DESC`)
        ;

      return userBookings;
    }),

  // Get booking by ID
  getBookingById: publicProcedure
    .input(z.object({
      bookingId: z.number(),
    }))
    .query(async ({ input }) => {
      const booking = await db.select()
        .from(bookings)
        .where(eq(bookings.id, input.bookingId))
        ;

      if (!booking) {
        throw new Error('Booking not found');
      }

      return booking;
    }),

  // Cancel booking
  cancelBooking: publicProcedure
    .input(z.object({
      token: z.string(),
      bookingId: z.number(),
    }))
    .mutation(async ({ input }) => {
      const decoded = jwt.verify(input.token, JWT_SECRET) as any;
      
      // Verify booking belongs to user
      const booking = await db.select()
        .from(bookings)
        .where(eq(bookings.id, input.bookingId))
        ;

      if (!booking) {
        throw new Error('Booking not found');
      }

      if (booking.userId !== decoded.userId) {
        throw new Error('Unauthorized');
      }

      // Cancel booking
      const result = await db.update(bookings)
        .set({
          status: 'cancelled',
          cancelledAt: new Date().toISOString(),
        })
        .where(eq(bookings.id, input.bookingId))
        .returning()
        ;

      return result;
    }),

  // Get all bookings (admin only)
  getAllBookings: publicProcedure
    .query(async () => {
      const allBookings = await db.select()
        .from(bookings)
        .orderBy(sql`${bookings.appointmentDate} DESC`)
        ;

      return allBookings;
    }),
});
