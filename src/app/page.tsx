'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar, type TabId } from '@/components/dashboard/sidebar';
import { Header, PageHeader } from '@/components/dashboard/header';
import { OverviewTab } from '@/components/dashboard/overview-tab';
import { InfrastructureTab } from '@/components/dashboard/infrastructure-tab';
import { AlertsTab } from '@/components/dashboard/alerts-tab';
import { RiskTab } from '@/components/dashboard/risk-tab';
import { AnalyticsTab } from '@/components/dashboard/analytics-tab';
import { ReportsTab } from '@/components/dashboard/reports-tab';
import { SettingsTab } from '@/components/dashboard/settings-tab';
import { ImageAnalysisModal } from '@/components/dashboard/image-analysis-modal';

const ALERT_COUNT = 11;

const tabComponents: Record<TabId, React.ComponentType> = {
  overview: OverviewTab,
  infrastructure: InfrastructureTab,
  alerts: AlertsTab,
  risk: RiskTab,
  analytics: AnalyticsTab,
  reports: ReportsTab,
  settings: SettingsTab,
};

const pageVariants = {
  initial: { opacity: 0, x: 8 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, x: -8, transition: { duration: 0.15 } },
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const ActiveTabComponent = tabComponents[activeTab];

  const handleUploadClick = useCallback(() => {
    setUploadModalOpen(true);
  }, []);

  const handleUploadClose = useCallback(() => {
    setUploadModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex items-start justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1600px] h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] lg:h-[calc(100vh-96px)] bg-white rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_32px_rgba(0,0,0,0.06)] border border-[#E5E5E5]/50 overflow-hidden flex">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          alertCount={ALERT_COUNT}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <Header activeTab={activeTab} alertCount={ALERT_COUNT} onUploadClick={handleUploadClick} />

          {/* Scrollable Content */}
          <main className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="p-6">
              <PageHeader activeTab={activeTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <ActiveTabComponent />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Image Analysis Modal */}
      <ImageAnalysisModal open={uploadModalOpen} onClose={handleUploadClose} />
    </div>
  );
}
