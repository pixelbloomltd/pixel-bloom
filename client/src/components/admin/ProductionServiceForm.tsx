import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Plus, Trash2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useExchangeRate } from '@/hooks/useExchangeRate';

const productionServiceSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  priceGHS: z.number().min(0, 'GHS price must be positive'),
  priceUSD: z.number().min(0, 'USD price must be positive'),
  duration: z.string().optional(),
  description: z.string().optional(),
  associatedService: z.string().optional(),
  active: z.boolean().default(true),
  sortOrder: z.number().default(0),
});

type ProductionServiceFormData = z.infer<typeof productionServiceSchema> & {
  features?: string[];
};

interface ProductionServiceFormProps {
  serviceId?: number;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProductionServiceForm({ serviceId, onClose, onSuccess }: ProductionServiceFormProps) {
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState('');
  const { convertToUSD, usdToGhs } = useExchangeRate();
  
  const { data: service } = trpc.productionServices.getById.useQuery(serviceId!, {
    enabled: !!serviceId,
  });

  const createMutation = trpc.productionServices.create.useMutation({
    onSuccess: () => {
      onSuccess();
      onClose();
    },
  });

  const updateMutation = trpc.productionServices.update.useMutation({
    onSuccess: () => {
      onSuccess();
      onClose();
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ProductionServiceFormData>({
    resolver: zodResolver(productionServiceSchema),
    defaultValues: {
      priceGHS: 0,
      priceUSD: 0,
      active: true,
      sortOrder: 0,
    },
  });

  // Watch GHS price to auto-calculate USD using current exchange rate
  const priceGHS = watch('priceGHS');

  useEffect(() => {
    if (service) {
      reset({
        name: service.name,
        priceGHS: service.priceGHS || 0,
        priceUSD: service.priceUSD || 0,
        duration: service.duration || '',
        description: service.description || '',
        associatedService: service.associatedService || '',
        active: Boolean(service.active),
        sortOrder: service.sortOrder || 0,
      });
      
      if (service.features) {
        try {
          const parsedFeatures = JSON.parse(service.features);
          setFeatures(parsedFeatures);
        } catch (e) {
          setFeatures([]);
        }
      }
    }
  }, [service, reset]);

  const onSubmit = (data: ProductionServiceFormData) => {
    const submitData = {
      ...data,
      features,
    };

    if (serviceId) {
      updateMutation.mutate({ id: serviceId, ...submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  // Calculate suggested USD price based on current exchange rate
  const suggestedUSD = priceGHS ? Math.round(convertToUSD(priceGHS)) : 0;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {serviceId ? 'Edit Production Service' : 'Add Production Service'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Name *
            </label>
            <input
              type="text"
              {...register('name')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="e.g., Basic Photography Package"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Dual Pricing */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-purple-900 mb-3">Dual Currency Pricing</h3>
            <p className="text-xs text-purple-700 mb-4">
              Set prices for both local (Ghana) and international clients
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (Ghana Cedis) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">GH₵</span>
                  <input
                    type="number"
                    step="0.01"
                    {...register('priceGHS', { valueAsNumber: true })}
                    className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="7500"
                  />
                </div>
                {errors.priceGHS && (
                  <p className="mt-1 text-sm text-red-600">{errors.priceGHS.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (US Dollars) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    {...register('priceUSD', { valueAsNumber: true })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="500"
                  />
                </div>
                {errors.priceUSD && (
                  <p className="mt-1 text-sm text-red-600">{errors.priceUSD.message}</p>
                )}
                {priceGHS > 0 && (
                  <p className="mt-1 text-xs text-purple-600">
                    Suggested: ${suggestedUSD} (based on GH₵{priceGHS})
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <input
              type="text"
              {...register('duration')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="e.g., 2 hours, Full day, Per month"
            />
          </div>

          {/* Associated Service */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Associated Service
            </label>
            <select
              {...register('associatedService')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Select a service</option>
              <option value="Photography">Photography</option>
              <option value="Video Production">Video Production</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Brand Strategy">Brand Strategy</option>
              <option value="Social Media">Social Media</option>
              <option value="Web Design">Web Design</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Brief description of the service..."
            />
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Features
            </label>
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="flex-1 px-4 py-2 bg-gray-50 rounded-lg text-sm">
                    {feature}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Add a feature..."
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Sort Order */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort Order
            </label>
            <input
              type="number"
              {...register('sortOrder', { valueAsNumber: true })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="0"
            />
          </div>

          {/* Active */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register('active')}
              className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
            />
            <label className="text-sm font-medium text-gray-700">
              Active (visible on website)
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : serviceId ? 'Update Service' : 'Create Service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
