'use client';

import { Search, Bell, Plus, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { TabId } from './sidebar';

const tabTitles: Record<TabId, string> = {
  overview: 'Overview',
  infrastructure: 'Infrastructure',
  alerts: 'Alerts',
  risk: 'Risk Assessment',
  analytics: 'Analytics',
  reports: 'Reports',
  settings: 'Settings',
};

const tabDescriptions: Record<TabId, string> = {
  overview: 'Predictive infrastructure health monitoring across all asset types',
  infrastructure: 'Monitor bridges, roads, railways, dams, and power grid assets',
  alerts: 'AI-detected defects, anomalies, and risk notifications',
  risk: 'Health scores, failure probability, and priority ranking',
  analytics: 'Prediction accuracy, data source coverage, and cost savings',
  reports: 'Generate inspection reports and risk assessments',
  settings: 'Configure AI models, data sources, and integrations',
};

interface HeaderProps {
  activeTab: TabId;
  alertCount: number;
  onUploadClick: () => void;
}

export function Header({ activeTab, alertCount, onUploadClick }: HeaderProps) {
  return (
    <header className="h-[72px] min-h-[72px] border-b border-[#E5E5E5] bg-white/80 backdrop-blur-sm flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {/* Search Bar */}
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search bridges, roads, alerts, reports..."
            className="w-full h-10 pl-10 pr-4 bg-[#F5F5F0] rounded-full text-[13px] text-[#111111] placeholder:text-[#9CA3AF] border border-transparent focus:border-[#E5E5E5] focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4">
        {/* Notification Bell */}
        <Button
          variant="ghost"
          size="icon"
          className="relative w-10 h-10 rounded-full hover:bg-[#F5F5F0]"
        >
          <Bell className="w-[18px] h-[18px] text-[#6B6B6B]" />
          {alertCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#EF4444] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {alertCount > 9 ? '9+' : alertCount}
            </span>
          )}
        </Button>

        {/* Primary CTA */}
        <Button onClick={onUploadClick} className="h-10 px-5 bg-black hover:bg-[#333333] text-white rounded-full text-[13px] font-semibold gap-2 shadow-sm">
          <Plus className="w-4 h-4" />
          Upload Image
        </Button>

        {/* User Avatar */}
        <button className="flex items-center gap-2 pl-2 cursor-pointer">
          <Avatar className="w-9 h-9 border-2 border-[#E5E5E5]">
            <AvatarFallback className="bg-black text-white text-[11px] font-semibold">
              NV
            </AvatarFallback>
          </Avatar>
          <ChevronDown className="w-3.5 h-3.5 text-[#9CA3AF]" />
        </button>
      </div>
    </header>
  );
}

export function PageHeader({ activeTab }: { activeTab: TabId }) {
  return (
    <div className="mb-6">
      <h2 className="text-[24px] font-bold text-[#111111] tracking-tight">
        {tabTitles[activeTab]}
      </h2>
      <p className="text-[13px] text-[#9CA3AF] mt-1">
        {tabDescriptions[activeTab]}
      </p>
    </div>
  );
}
