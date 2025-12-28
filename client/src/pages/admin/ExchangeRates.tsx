import { useState } from 'react';
import { RefreshCw, TrendingUp, Calendar, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function ExchangeRates() {
  const [isUpdating, setIsUpdating] = useState(false);

  const { data: currentRate, refetch: refetchRate } = trpc.exchangeRate.getCurrent.useQuery();
  const { data: history, refetch: refetchHistory } = trpc.exchangeRate.getHistory.useQuery();
  const updateRateMutation = trpc.exchangeRate.updateRate.useMutation();

  const handleManualUpdate = async () => {
    setIsUpdating(true);
    try {
      await updateRateMutation.mutateAsync();
      await refetchRate();
      await refetchHistory();
      toast.success('Exchange rate updated successfully!');
    } catch (error) {
      toast.error('Failed to update exchange rate');
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Exchange Rates</h1>
          <p className="text-gray-600">Manage GHS to USD currency conversion rates</p>
        </div>
        <Button
          onClick={handleManualUpdate}
          disabled={isUpdating}
          className="bg-purple-600 hover:bg-purple-700"
        >
          {isUpdating ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4 mr-2" />
              Update Now
            </>
          )}
        </Button>
      </div>

      {/* Current Rate Card */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-display font-bold mb-1">Current Exchange Rate</h2>
            <p className="text-sm text-gray-600">
              Last updated: {currentRate?.lastUpdated 
                ? format(new Date(currentRate.lastUpdated), 'PPpp')
                : 'Never'}
            </p>
          </div>
          <div className="bg-purple-100 p-3 rounded-xl">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-sm text-gray-600 mb-2">GHS to USD</div>
            <div className="text-4xl font-bold text-purple-600 mb-1">
              {currentRate?.ghsToUsd.toFixed(4) || '0.0667'}
            </div>
            <div className="text-sm text-gray-500">
              GH₵ 1 = ${currentRate?.ghsToUsd.toFixed(4) || '0.0667'} USD
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-sm text-gray-600 mb-2">USD to GHS</div>
            <div className="text-4xl font-bold text-pink-600 mb-1">
              {currentRate?.usdToGhs.toFixed(2) || '15.00'}
            </div>
            <div className="text-sm text-gray-500">
              $1 USD = GH₵ {currentRate?.usdToGhs.toFixed(2) || '15.00'}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
          <Database className="w-4 h-4" />
          <span>Source: {currentRate?.source || 'fallback'}</span>
        </div>
      </div>

      {/* Rate History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-display font-bold">Rate History</h2>
          </div>
          <p className="text-sm text-gray-600 mt-1">Last 30 exchange rate updates</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rate (GHS to USD)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  USD to GHS
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {history && history.length > 0 ? (
                history.map((rate) => (
                  <tr key={rate.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {format(new Date(rate.fetchedAt), 'PPpp')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-purple-600">
                      {rate.rate.toFixed(4)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-pink-600">
                      {(1 / rate.rate).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {rate.source}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {rate.isActive ? (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Active
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                          Inactive
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No rate history available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 mb-2">Automatic Updates</h3>
        <p className="text-sm text-blue-800">
          Exchange rates are automatically updated daily at 2:00 AM from ExchangeRate-API. 
          You can also manually trigger an update at any time using the "Update Now" button above.
        </p>
      </div>
    </div>
  );
}
