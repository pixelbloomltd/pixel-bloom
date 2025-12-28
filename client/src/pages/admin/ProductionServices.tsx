import { useState } from 'react';
import { Link } from 'wouter';
import { Plus, Edit2, Trash2, DollarSign, Clock } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import ProductionServiceForm from '@/components/admin/ProductionServiceForm';

export default function ProductionServicesAdmin() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | undefined>();

  const { data: services, refetch } = trpc.productionServices.getAll.useQuery({
    activeOnly: false,
  });

  const deleteMutation = trpc.productionServices.delete.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleEdit = (id: number) => {
    setEditingId(id);
    setShowForm(true);
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(undefined);
  };

  const handleSuccess = () => {
    refetch();
  };

  const formatPrice = (price: number | null | undefined, currency: string) => {
    const symbols: Record<string, string> = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      CAD: 'C$',
      AUD: 'A$',
    };
    
    if (price === null || price === undefined) {
      return `${symbols[currency] || currency} 0`;
    }
    
    return `${symbols[currency] || currency} ${price.toLocaleString()}`;
  };

  const parseFeatures = (featuresJson: string | null) => {
    if (!featuresJson) return [];
    try {
      return JSON.parse(featuresJson);
    } catch {
      return [];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Production Services</h1>
              <p className="mt-2 text-gray-600">
                Manage your production service packages and pricing
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/admin/dashboard">
                <a className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Back to Dashboard
                </a>
              </Link>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add New Service
              </button>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {!services || services.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No production services yet
            </h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first production service package.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Production Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const features = parseFeatures(service.features);
              
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{service.name}</h3>
                        {service.associatedService && (
                          <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-medium">
                            {service.associatedService}
                          </span>
                        )}
                      </div>
                      {!service.active && (
                        <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded">
                          Inactive
                        </span>
                      )}
                    </div>
                    
                    <div className="text-3xl font-bold">
                      {formatPrice(service.price, service.currency || 'USD')}
                    </div>
                    
                    {service.duration && (
                      <div className="flex items-center gap-2 mt-2 text-purple-100">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{service.duration}</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    {service.description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {service.description}
                      </p>
                    )}

                    {features.length > 0 && (
                      <div className="space-y-2 mb-6">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Includes:
                        </p>
                        <ul className="space-y-1">
                          {features.slice(0, 3).map((feature: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="text-purple-600 mt-1">•</span>
                              <span className="line-clamp-1">{feature}</span>
                            </li>
                          ))}
                          {features.length > 3 && (
                            <li className="text-sm text-gray-500 italic">
                              +{features.length - 3} more features
                            </li>
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => handleEdit(service.id)}
                        className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(service.id, service.name)}
                        className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <ProductionServiceForm
          serviceId={editingId}
          onClose={handleCloseForm}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
