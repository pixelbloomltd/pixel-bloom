import { trpc } from '@/lib/trpc';

/**
 * Custom hook to get current GHS to USD exchange rate
 * Returns the rate and conversion utilities
 */
export function useExchangeRate() {
  const { data, isLoading, error } = trpc.exchangeRate.getCurrent.useQuery(undefined, {
    staleTime: 1000 * 60 * 60, // 1 hour - rate doesn't change frequently
    cacheTime: 1000 * 60 * 60 * 24, // 24 hours
    refetchOnWindowFocus: false,
  });

  const rate = data?.rate || 0.0667; // Fallback: GHS 15 = $1 USD
  const usdToGhs = data?.usdToGhs || 15;

  /**
   * Convert GHS to USD
   */
  const convertToUSD = (amountGHS: number): number => {
    return Number((amountGHS * rate).toFixed(2));
  };

  /**
   * Convert USD to GHS
   */
  const convertToGHS = (amountUSD: number): number => {
    return Number((amountUSD * usdToGhs).toFixed(2));
  };

  /**
   * Format price with currency symbol
   */
  const formatPrice = (amountGHS: number, currency: 'GHS' | 'USD' = 'GHS'): string => {
    if (currency === 'GHS') {
      return `GH₵ ${amountGHS.toLocaleString()}`;
    } else {
      const amountUSD = convertToUSD(amountGHS);
      return `$${amountUSD.toLocaleString()}`;
    }
  };

  return {
    rate,
    usdToGhs,
    isLoading,
    error,
    convertToUSD,
    convertToGHS,
    formatPrice,
    lastUpdated: data?.lastUpdated,
    source: data?.source,
  };
}
