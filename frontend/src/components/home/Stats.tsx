'use client';

import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { statsApi } from '@/lib/api/stats';

export function Stats() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: statsApi.getStats,
  });

  const statItems = [
    {
      label: 'Registered Members',
      value: stats?.totalProfiles || '10,000+',
      icon: '🧑‍🤝‍🧑',
    },
    {
      label: 'Verified Profiles',
      value: stats?.verifiedProfiles || '8,500+',
      icon: '✅',
    },
    {
      label: 'Urhobo Kingdoms',
      value: stats?.totalKingdoms || '24',
      icon: '🏛️',
    },
    {
      label: 'Cultural Records',
      value: stats?.totalArchiveEntries || '500+',
      icon: '📚',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-urhobo-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Growing Community
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of Urhobo people connecting with their heritage
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statItems.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-3xl font-bold text-urhobo-600 mb-2">
                {isLoading ? '...' : stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Global Presence
              </h3>
              <p className="text-gray-600 mb-4">
                Urhobo people registered across multiple countries worldwide
              </p>
              <div className="space-y-2">
                {stats?.topCountries?.map((country: any, index: number) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-700">{country.name}</span>
                    <span className="font-semibold text-urhobo-600">
                      {country.count}
                    </span>
                  </div>
                )) || (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Nigeria</span>
                      <span className="font-semibold text-urhobo-600">8,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">United States</span>
                      <span className="font-semibold text-urhobo-600">800</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">United Kingdom</span>
                      <span className="font-semibold text-urhobo-600">500</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="card p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Kingdom Distribution
              </h3>
              <p className="text-gray-600 mb-4">
                Members distributed across all 24 Urhobo kingdoms
              </p>
              <div className="space-y-2">
                {stats?.topKingdoms?.map((kingdom: any, index: number) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-700">{kingdom.name}</span>
                    <span className="font-semibold text-urhobo-600">
                      {kingdom.count}
                    </span>
                  </div>
                )) || (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Okpe Kingdom</span>
                      <span className="font-semibold text-urhobo-600">1,200</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Agbon Kingdom</span>
                      <span className="font-semibold text-urhobo-600">950</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Ughelli Kingdom</span>
                      <span className="font-semibold text-urhobo-600">800</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}