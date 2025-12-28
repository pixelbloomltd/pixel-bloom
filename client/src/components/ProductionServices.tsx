import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Check, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductionServicesProps {
  associatedService?: string;
  title?: string;
  description?: string;
}

export default function ProductionServices({ 
  associatedService, 
  title = "Our Services",
  description = "Choose the perfect package for your project"
}: ProductionServicesProps) {
  const [currency, setCurrency] = useState<'GHS' | 'USD'>('GHS');
  
  const { data: services, isLoading } = trpc.productionServices.getAll.useQuery({
    associatedService,
    activeOnly: true,
  });

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-xl text-gray-600">{description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-8 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-12 bg-gray-200 rounded w-1/2 mb-6"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!services || services.length === 0) {
    return null;
  }

  const parseFeatures = (featuresJson: string | null) => {
    if (!featuresJson) return [];
    try {
      return JSON.parse(featuresJson);
    } catch {
      return [];
    }
  };

  const formatPrice = (priceGHS: number, priceUSD: number) => {
    if (currency === 'GHS') {
      return `GH₵ ${priceGHS.toLocaleString()}`;
    } else {
      return `$ ${priceUSD.toLocaleString()}`;
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
          >
            {description}
          </motion.p>
          
          {/* Currency Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center bg-white rounded-full p-1 shadow-md"
          >
            <button
              onClick={() => setCurrency('GHS')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                currency === 'GHS'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ghana Cedis (GH₵)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                currency === 'USD'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              US Dollars ($)
            </button>
          </motion.div>
          
          <p className="text-sm text-gray-500 mt-4">
            {currency === 'GHS' 
              ? '🇬🇭 Pricing for local (Ghana) clients' 
              : '🌍 Pricing for international clients'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const features = parseFeatures(service.features);
            const displayFeatures = features.slice(0, 3);
            const remainingCount = features.length - 3;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                {/* Header */}
                <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                  
                  {service.associatedService && (
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                      {service.associatedService}
                    </span>
                  )}
                  
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-4xl font-bold">
                      {formatPrice(service.priceGHS, service.priceUSD)}
                    </span>
                  </div>
                  
                  {service.duration && (
                    <div className="flex items-center gap-2 text-purple-100">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{service.duration}</span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-8 flex-1 flex flex-col">
                  {service.description && (
                    <p className="text-gray-600 mb-6">
                      {service.description}
                    </p>
                  )}

                  {features.length > 0 && (
                    <div className="space-y-3 mb-8 flex-1">
                      <p className="text-sm font-semibold text-gray-900">Includes:</p>
                      {displayFeatures.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="mt-1 flex-shrink-0">
                            <Check className="w-5 h-5 text-purple-600" />
                          </div>
                          <span className="text-gray-700 text-sm">•{feature}</span>
                        </div>
                      ))}
                      {remainingCount > 0 && (
                        <p className="text-sm text-purple-600 font-medium pl-8">
                          +{remainingCount} more feature{remainingCount > 1 ? 's' : ''}
                        </p>
                      )}
                    </div>
                  )}

                  {/* CTA Button */}
                  <button className="w-full py-3 px-6 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200">
                    Get Started
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Optional: Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-white rounded-2xl p-10 shadow-lg"
        >
          <DollarSign className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Need a Custom Package?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Every project is unique. Let's discuss your specific needs and create a tailored solution that fits your budget and goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200"
          >
            Request Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
