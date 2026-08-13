'use client';

import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  Bell,
  ShieldAlert,
  BarChart3,
  FileText,
  Settings,
  ChevronDown,
  Users,
  Route,
  TrainFront,
  Droplets,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

export type TabId =
  | 'overview'
  | 'infrastructure'
  | 'alerts'
  | 'risk'
  | 'analytics'
  | 'reports'
  | 'settings';

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  alertCount: number;
}

const navItems: { id: TabId; label: string; icon: React.ElementType; badge?: number }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'infrastructure', label: 'Infrastructure', icon: Building2 },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'risk', label: 'Risk Assessment', icon: ShieldAlert },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const projects = [
  { name: 'Bridges & Flyovers', status: 'warning' as const, icon: Building2 },
  { name: 'Roads & Highways', status: 'healthy' as const, icon: Route },
  { name: 'Railways & Tunnels', status: 'healthy' as const, icon: TrainFront },
  { name: 'Dams & Utilities', status: 'healthy' as const, icon: Droplets },
];

const teamMembers = [
  { name: 'Aarav Sharma', role: 'ML Engineer', initials: 'AS', color: 'bg-black text-white' },
  { name: 'Priya Patel', role: 'CV Specialist', initials: 'PP', color: 'bg-[#14B8A6] text-white' },
  { name: 'Rahul Verma', role: 'Structural Engineer', initials: 'RV', color: 'bg-[#F59E0B] text-white' },
];

export function Sidebar({ activeTab, onTabChange, alertCount }: SidebarProps) {
  return (
    <aside className="w-[280px] min-w-[280px] bg-white border-r border-[#E5E5E5] flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <ShieldAlert className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight text-[#111111] leading-tight">
              Project Sentinel
            </h1>
            <p className="text-[11px] font-medium text-[#9CA3AF] leading-tight">
              Infrastructure Intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 flex-1">
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 relative group cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-white font-semibold'
                    : 'text-[#6B6B6B] hover:bg-[#F5F5F0] hover:text-[#111111]'
                }`}
              >
                <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-white' : 'text-[#9CA3AF] group-hover:text-[#111111]'}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.id === 'alerts' && alertCount > 0 && (
                  <span
                    className={`min-w-[20px] h-5 flex items-center justify-center rounded-full text-[11px] font-semibold px-1.5 ${
                      isActive
                        ? 'bg-white text-[#EF4444]'
                        : 'bg-[#EF4444] text-white'
                    }`}
                  >
                    {alertCount}
                  </span>
                )}
                {item.id === 'infrastructure' && (
                  <ChevronDown className={`w-4 h-4 ${isActive ? 'text-white/60' : 'text-[#9CA3AF]'}`} />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Projects Section */}
      <div className="px-3">
        <Separator className="bg-[#E5E5E5]" />
        <div className="pt-4 pb-2 px-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Monitored Infrastructure
          </p>
        </div>
        <ScrollArea className="max-h-[140px]">
          <div className="space-y-0.5 pb-2">
            {projects.map((project) => {
              const ProjectIcon = project.icon;
              return (
                <div
                  key={project.name}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F5F5F0] transition-colors cursor-pointer"
                >
                  <ProjectIcon className="w-4 h-4 text-[#9CA3AF]" />
                  <span className="flex-1 text-[13px] font-medium text-[#6B6B6B] truncate">
                    {project.name}
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      project.status === 'healthy'
                        ? 'bg-[#22C55E]'
                        : 'bg-[#F59E0B]'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Team Section */}
      <div className="px-3 mt-auto pb-4">
        <div className="px-3 pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Team Members
          </p>
        </div>
        <div className="space-y-1">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F5F5F0] transition-colors cursor-pointer"
            >
              <Avatar className="w-7 h-7">
                <AvatarFallback
                  className={`${member.color} text-[10px] font-semibold`}
                >
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-[#111111] truncate leading-tight">
                  {member.name}
                </p>
                <p className="text-[11px] text-[#9CA3AF] truncate leading-tight">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
