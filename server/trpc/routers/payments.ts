import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../../db';
import { bookings } from '../../db/schema';
import { eq } from 'drizzle-orm';

// Paystack configuration
const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || 'sk_test_your_key_here';
const PAYSTACK_PUBLIC_KEY = process.env.PAYSTACK_PUBLIC_KEY || 'pk_test_your_key_here';

export const paymentsRouter = router({
  // Get Paystack public key for frontend
  getPublicKey: publicProcedure
    .query(() => {
      return { publicKey: PAYSTACK_PUBLIC_KEY };
    }),

  // Initialize payment
  initializePayment: publicProcedure
    .input(z.object({
      bookingId: z.number(),
      email: z.string().email(),
      amount: z.number(), // in kobo (GHS) or cents (USD)
      currency: z.string(), // GHS or USD
    }))
    .mutation(async ({ input }) => {
      // Get booking details
      const booking = await db.select()
        .from(bookings)
        .where(eq(bookings.id, input.bookingId))
        ;

      if (!booking) {
        throw new Error('Booking not found');
      }

      // Initialize Paystack payment
      const response = await fetch('https://api.paystack.co/transaction/initialize', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: input.email,
          amount: input.amount, // Amount in kobo/cents
          currency: input.currency,
          reference: `PB-${booking.id}-${Date.now()}`,
          metadata: {
            bookingId: booking.id,
            packageName: booking.packageName,
            appointmentDate: booking.appointmentDate,
            appointmentTime: booking.appointmentTime,
          },
          callback_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/booking/confirm/${booking.id}`,
        }),
      });

      const data = await response.json();

      if (!data.status) {
        throw new Error(data.message || 'Payment initialization failed');
      }

      // Update booking with payment reference
      await db.update(bookings)
        .set({
          paymentReference: data.data.reference,
        })
        .where(eq(bookings.id, input.bookingId));

      return {
        authorizationUrl: data.data.authorization_url,
        accessCode: data.data.access_code,
        reference: data.data.reference,
      };
    }),

  // Verify payment
  verifyPayment: publicProcedure
    .input(z.object({
      reference: z.string(),
    }))
    .mutation(async ({ input }) => {
      // Verify payment with Paystack
      const response = await fetch(`https://api.paystack.co/transaction/verify/${input.reference}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`,
        },
      });

      const data = await response.json();

      if (!data.status) {
        throw new Error('Payment verification failed');
      }

      const paymentData = data.data;

      // Get booking ID from metadata
      const bookingId = paymentData.metadata.bookingId;

      // Update booking status
      if (paymentData.status === 'success') {
        await db.update(bookings)
          .set({
            paymentStatus: 'paid',
            status: 'confirmed',
            confirmedAt: new Date().toISOString(),
            paymentMethod: 'paystack',
          })
          .where(eq(bookings.id, bookingId));
      } else {
        await db.update(bookings)
          .set({
            paymentStatus: 'failed',
          })
          .where(eq(bookings.id, bookingId));
      }

      return {
        status: paymentData.status,
        amount: paymentData.amount / 100, // Convert from kobo/cents
        currency: paymentData.currency,
        paidAt: paymentData.paid_at,
        bookingId,
      };
    }),

  // Handle Paystack webhook (for automatic payment confirmation)
  handleWebhook: publicProcedure
    .input(z.object({
      event: z.string(),
      data: z.any(),
    }))
    .mutation(async ({ input }) => {
      // Handle different webhook events
      if (input.event === 'charge.success') {
        const paymentData = input.data;
        const bookingId = paymentData.metadata?.bookingId;

        if (bookingId) {
          await db.update(bookings)
            .set({
              paymentStatus: 'paid',
              status: 'confirmed',
              confirmedAt: new Date().toISOString(),
              paymentMethod: 'paystack',
            })
            .where(eq(bookings.id, bookingId));
        }
      }

      return { received: true };
    }),
});
