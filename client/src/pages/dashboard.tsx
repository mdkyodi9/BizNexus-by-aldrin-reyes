import { useState } from "react";
import Sidebar from "@/components/sidebar";
import DashboardMetrics from "@/components/dashboard-metrics";
import CrmSection from "@/components/crm-section";
import AnalyticsSection from "@/components/analytics-section";
import ContentSection from "@/components/content-section";
import BillingSection from "@/components/billing-section";
import RealtimeSection from "@/components/realtime-section";
import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type Section = 'dashboard' | 'crm' | 'analytics' | 'content' | 'billing' | 'realtime';

const sectionConfig = {
  dashboard: {
    title: 'Dashboard Overview',
    description: 'Monitor your business performance and key metrics'
  },
  crm: {
    title: 'Customer Relationship Management',
    description: 'Manage your customer relationships and sales pipeline'
  },
  analytics: {
    title: 'User Analytics',
    description: 'Track user engagement and behavior patterns'
  },
  content: {
    title: 'Content Management',
    description: 'Upload, organize, and manage your digital content'
  },
  billing: {
    title: 'Subscription & Billing',
    description: 'Manage subscriptions, pricing, and revenue'
  },
  realtime: {
    title: 'Real-time Data Monitoring',
    description: 'Live updates and system performance metrics'
  }
};

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardMetrics />;
      case 'crm':
        return <CrmSection />;
      case 'analytics':
        return <AnalyticsSection />;
      case 'content':
        return <ContentSection />;
      case 'billing':
        return <BillingSection />;
      case 'realtime':
        return <RealtimeSection />;
      default:
        return <DashboardMetrics />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-custom-text">
                {sectionConfig[activeSection].title}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {sectionConfig[activeSection].description}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center p-0">
                  3
                </Badge>
              </Button>
              
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-10"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-custom-bg">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
