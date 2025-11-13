'use client';

import { DashboardOverview } from './DashboardOverview';
import { ProfileManager } from './ProfileManager';
import { FamilyTree } from './FamilyTree';
import { SearchInterface } from './SearchInterface';
import { CulturalArchive } from './CulturalArchive';
import { HallOfFame } from './HallOfFame';
import { CommunityMap } from './CommunityMap';
import { VerificationStatus } from './VerificationStatus';
import { AdminUserManagement } from './AdminUserManagement';
import { AdminVerificationRequests } from './AdminVerificationRequests';
import { AdminArchiveManagement } from './AdminArchiveManagement';
import { AdminAnalytics } from './AdminAnalytics';

interface DashboardContentProps {
  activeTab: string;
}

export function DashboardContent({ activeTab }: DashboardContentProps) {
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview />;
      case 'profile':
        return <ProfileManager />;
      case 'family':
        return <FamilyTree />;
      case 'search':
        return <SearchInterface />;
      case 'archive':
        return <CulturalArchive />;
      case 'hall-of-fame':
        return <HallOfFame />;
      case 'map':
        return <CommunityMap />;
      case 'verification':
        return <VerificationStatus />;
      case 'admin-users':
        return <AdminUserManagement />;
      case 'admin-verification':
        return <AdminVerificationRequests />;
      case 'admin-archive':
        return <AdminArchiveManagement />;
      case 'admin-analytics':
        return <AdminAnalytics />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex-1 p-6">
      {renderContent()}
    </div>
  );
}