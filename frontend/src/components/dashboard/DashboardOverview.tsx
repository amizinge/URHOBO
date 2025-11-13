'use client';

import { useQuery } from '@tanstack/react-query';
import { statsApi } from '@/lib/api/stats';
import { FaUser, FaUsers, FaCheckCircle, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

export function DashboardOverview() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: statsApi.getStats,
  });

  const statsCards = [
    {
      title: 'Total Members',
      value: stats?.totalProfiles || '0',
      icon: FaUsers,
      color: 'bg-blue-500',
      description: 'Registered community members',
    },
    {
      title: 'Verified Profiles',
      value: stats?.verifiedProfiles || '0',
      icon: FaCheckCircle,
      color: 'bg-green-500',
      description: 'Community verified profiles',
    },
    {
      title: 'Urhobo Kingdoms',
      value: stats?.totalKingdoms || '24',
      icon: FaUsers,
      color: 'bg-urhobo-500',
      description: 'Traditional kingdoms represented',
    },
    {
      title: 'Pending Verifications',
      value: stats?.pendingVerifications || '0',
      icon: FaClock,
      color: 'bg-yellow-500',
      description: 'Awaiting community verification',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">
          Welcome to your Urhobo Registry dashboard. Here's what's happening in the community.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {isLoading ? '...' : stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.description}</div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{stat.title}</h3>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Registrations */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Registrations</h3>
          <div className="space-y-4">
            {stats?.recentRegistrations?.map((registration: any, index: number) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-urhobo-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {registration.name?.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{registration.name}</div>
                  <div className="text-sm text-gray-500">
                    Joined {new Date(registration.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-sm text-urhobo-600 font-medium">
                  {registration.kingdom}
                </div>
              </div>
            )) || (
              <div className="text-center py-8 text-gray-500">
                No recent registrations to display
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-600" />
                <span className="font-medium text-gray-900">Complete Your Profile</span>
              </div>
              <span className="text-blue-600">→</span>
            </button>
            
            <button className="w-full flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <FaUsers className="text-green-600" />
                <span className="font-medium text-gray-900">Add Family Members</span>
              </div>
              <span className="text-green-600">→</span>
            </button>
            
            <button className="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <FaCheckCircle className="text-purple-600" />
                <span className="font-medium text-gray-900">Request Verification</span>
              </div>
              <span className="text-purple-600">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Community Highlights */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Highlights</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🏆</div>
            <h4 className="font-semibold text-gray-900 mb-2">Hall of Fame</h4>
            <p className="text-sm text-gray-600">
              Discover notable Urhobo individuals who have made significant contributions
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-semibold text-gray-900 mb-2">Cultural Archive</h4>
            <p className="text-sm text-gray-600">
              Explore our rich collection of traditions, rituals, and historical records
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl mb-2">🗺️</div>
            <h4 className="font-semibold text-gray-900 mb-2">Community Map</h4>
            <p className="text-sm text-gray-600">
              See how the Urhobo community is distributed across the globe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}