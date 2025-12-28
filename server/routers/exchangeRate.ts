import { z } from 'zod';
import { publicProcedure, adminProcedure, router } from '../trpc/trpc.js';
import { ExchangeRateService } from '../services/exchangeRateService.js';

export const exchangeRateRouter = router({
  /**
   * Get current exchange rate info (public)
   */
  getCurrent: publicProcedure.query(async () => {
    return await ExchangeRateService.getExchangeRateInfo();
  }),

  /**
   * Get current rate value only (public)
   */
  getCurrentRate: publicProcedure.query(async () => {
    const rate = await ExchangeRateService.getCurrentRate();
    return { rate };
  }),

  /**
   * Convert GHS to USD (public)
   */
  convertGHStoUSD: publicProcedure
    .input(z.object({ amountGHS: z.number() }))
    .query(async ({ input }) => {
      const amountUSD = await ExchangeRateService.convertGHStoUSD(input.amountGHS);
      return { amountGHS: input.amountGHS, amountUSD };
    }),

  /**
   * Convert USD to GHS (public)
   */
  convertUSDtoGHS: publicProcedure
    .input(z.object({ amountUSD: z.number() }))
    .query(async ({ input }) => {
      const amountGHS = await ExchangeRateService.convertUSDtoGHS(input.amountUSD);
      return { amountUSD: input.amountUSD, amountGHS };
    }),

  /**
   * Manually trigger exchange rate update (admin only)
   */
  updateRate: adminProcedure.mutation(async () => {
    await ExchangeRateService.updateDailyRate();
    return await ExchangeRateService.getExchangeRateInfo();
  }),

  /**
   * Get exchange rate history (admin only)
   */
  getHistory: adminProcedure.query(async () => {
    const { db } = await import('../db/index.js');
    const { exchangeRates } = await import('../db/schema.js');
    const { desc, and, eq } = await import('drizzle-orm');

    const history = await db
      .select()
      .from(exchangeRates)
      .where(
        and(
          eq(exchangeRates.fromCurrency, 'GHS'),
          eq(exchangeRates.toCurrency, 'USD')
        )
      )
      .orderBy(desc(exchangeRates.fetchedAt))
      .limit(30);

    return history;
  }),
});
