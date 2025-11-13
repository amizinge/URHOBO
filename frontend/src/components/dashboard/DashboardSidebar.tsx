'use client';

import { useAuth } from '@/contexts/AuthContext';
import { 
  FaTachometerAlt, 
  FaUser, 
  FaUsers, 
  FaSearch, 
  FaBookOpen, 
  FaAward, 
  FaMapMarkedAlt,
  FaCheckCircle,
  FaCog
} from 'react-icons/fa';

interface DashboardSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function DashboardSidebar({ activeTab, setActiveTab }: DashboardSidebarProps) {
  const { user } = useAuth();

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: FaTachometerAlt },
    { id: 'profile', label: 'My Profile', icon: FaUser },
    { id: 'family', label: 'My Family', icon: FaUsers },
    { id: 'search', label: 'Search', icon: FaSearch },
    { id: 'archive', label: 'Cultural Archive', icon: FaBookOpen },
    { id: 'hall-of-fame', label: 'Hall of Fame', icon: FaAward },
    { id: 'map', label: 'Community Map', icon: FaMapMarkedAlt },
    { id: 'verification', label: 'Verification', icon: FaCheckCircle },
  ];

  const adminItems = [
    { id: 'admin-users', label: 'User Management', icon: FaUsers },
    { id: 'admin-verification', label: 'Verification Requests', icon: FaCheckCircle },
    { id: 'admin-archive', label: 'Archive Management', icon: FaBookOpen },
    { id: 'admin-analytics', label: 'Analytics', icon: FaTachometerAlt },
  ];

  const renderMenuItems = (items: any[]) => (
    items.map((item) => {
      const Icon = item.icon;
      return (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            activeTab === item.id
              ? 'bg-urhobo-100 text-urhobo-700'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          }`}
        >
          <Icon className="w-5 h-5" />
          <span>{item.label}</span>
        </button>
      );
    })
  );

  return (
    <div className="w-64 bg-white shadow-lg min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-urhobo-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {user?.email?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{user?.email}</h3>
            <p className="text-sm text-gray-500 capitalize">{user?.role?.toLowerCase()}</p>
          </div>
        </div>

        <nav className="space-y-2">
          <div className="mb-4">
            <h4 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Personal
            </h4>
            {renderMenuItems(menuItems.slice(0, 4))}
          </div>

          <div className="mb-4">
            <h4 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Community
            </h4>
            {renderMenuItems(menuItems.slice(4, 7))}
          </div>

          <div className="mb-4">
            <h4 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Account
            </h4>
            {renderMenuItems([menuItems[7]])}
          </div>

          {(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') && (
            <div className="mb-4">
              <h4 className="px-4 py-2 text-xs font-semibold text-red-500 uppercase tracking-wider">
                Administration
              </h4>
              {renderMenuItems(adminItems)}
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}