import { db } from '../db/index.js';
import { exchangeRates } from '../db/schema.js';
import { desc, and, eq } from 'drizzle-orm';

const EXCHANGE_RATE_API_KEY = process.env.EXCHANGE_RATE_API_KEY || 'demo'; // Free tier doesn't need key
const EXCHANGE_RATE_API_URL = 'https://open.exchangerate-api.com/v6/latest';

interface ExchangeRateResponse {
  result: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  rates: {
    [key: string]: number;
  };
}

export class ExchangeRateService {
  /**
   * Fetch latest GHS to USD exchange rate from API
   */
  static async fetchGHStoUSD(): Promise<number> {
    try {
      // Fetch from ExchangeRate-API (free, no key required)
      const response = await fetch(`${EXCHANGE_RATE_API_URL}/GHS`);
      
      if (!response.ok) {
        throw new Error(`Exchange rate API returned ${response.status}`);
      }

      const data: ExchangeRateResponse = await response.json();
      
      if (data.result !== 'success' || !data.rates.USD) {
        throw new Error('Invalid response from exchange rate API');
      }

      const rate = data.rates.USD;
      console.log(`✅ Fetched GHS to USD rate: ${rate} (1 GHS = $${rate} USD)`);
      
      return rate;
    } catch (error) {
      console.error('❌ Error fetching exchange rate:', error);
      throw error;
    }
  }

  /**
   * Update exchange rate in database
   */
  static async updateExchangeRate(rate: number, source: string = 'exchangerate-api'): Promise<void> {
    try {
      // Deactivate old rates
      await db
        .update(exchangeRates)
        .set({ 
          isActive: false,
          updatedAt: new Date().toISOString()
        })
        .where(
          and(
            eq(exchangeRates.fromCurrency, 'GHS'),
            eq(exchangeRates.toCurrency, 'USD'),
            eq(exchangeRates.isActive, true)
          )
        );

      // Insert new rate
      await db.insert(exchangeRates).values({
        fromCurrency: 'GHS',
        toCurrency: 'USD',
        rate,
        source,
        fetchedAt: new Date().toISOString(),
        isActive: true,
      });

      console.log(`✅ Exchange rate updated in database: 1 GHS = $${rate} USD`);
    } catch (error) {
      console.error('❌ Error updating exchange rate in database:', error);
      throw error;
    }
  }

  /**
   * Get current active exchange rate from database
   */
  static async getCurrentRate(): Promise<number> {
    try {
      const result = await db
        .select()
        .from(exchangeRates)
        .where(
          and(
            eq(exchangeRates.fromCurrency, 'GHS'),
            eq(exchangeRates.toCurrency, 'USD'),
            eq(exchangeRates.isActive, true)
          )
        )
        .orderBy(desc(exchangeRates.fetchedAt))
        .limit(1);

      if (result.length === 0) {
        console.warn('⚠️ No active exchange rate found, using fallback rate: 0.0667');
        return 0.0667; // Fallback: GHS 15 = $1 USD
      }

      return result[0].rate;
    } catch (error) {
      console.error('❌ Error getting current exchange rate:', error);
      return 0.0667; // Fallback
    }
  }

  /**
   * Fetch and update exchange rate (main method)
   */
  static async updateDailyRate(): Promise<void> {
    try {
      console.log('🔄 Starting daily exchange rate update...');
      
      const rate = await this.fetchGHStoUSD();
      await this.updateExchangeRate(rate);
      
      console.log('✅ Daily exchange rate update completed successfully');
    } catch (error) {
      console.error('❌ Daily exchange rate update failed:', error);
      // Don't throw - we have fallback rates in database
    }
  }

  /**
   * Convert GHS to USD
   */
  static async convertGHStoUSD(amountGHS: number): Promise<number> {
    const rate = await this.getCurrentRate();
    return Number((amountGHS * rate).toFixed(2));
  }

  /**
   * Convert USD to GHS
   */
  static async convertUSDtoGHS(amountUSD: number): Promise<number> {
    const rate = await this.getCurrentRate();
    return Number((amountUSD / rate).toFixed(2));
  }

  /**
   * Get exchange rate info (for display)
   */
  static async getExchangeRateInfo(): Promise<{
    rate: number;
    ghsToUsd: number;
    usdToGhs: number;
    lastUpdated: string;
    source: string;
  }> {
    try {
      const result = await db
        .select()
        .from(exchangeRates)
        .where(
          and(
            eq(exchangeRates.fromCurrency, 'GHS'),
            eq(exchangeRates.toCurrency, 'USD'),
            eq(exchangeRates.isActive, true)
          )
        )
        .orderBy(desc(exchangeRates.fetchedAt))
        .limit(1);

      if (result.length === 0) {
        return {
          rate: 0.0667,
          ghsToUsd: 0.0667,
          usdToGhs: 15,
          lastUpdated: new Date().toISOString(),
          source: 'fallback',
        };
      }

      const rateData = result[0];
      return {
        rate: rateData.rate,
        ghsToUsd: rateData.rate,
        usdToGhs: Number((1 / rateData.rate).toFixed(2)),
        lastUpdated: rateData.fetchedAt,
        source: rateData.source,
      };
    } catch (error) {
      console.error('❌ Error getting exchange rate info:', error);
      return {
        rate: 0.0667,
        ghsToUsd: 0.0667,
        usdToGhs: 15,
        lastUpdated: new Date().toISOString(),
        source: 'fallback',
      };
    }
  }
}
