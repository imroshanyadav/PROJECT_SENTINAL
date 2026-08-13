'use client';

import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Shield,
  Webhook,
  Key,
  Monitor,
  Save,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

interface SettingToggle {
  label: string;
  description: string;
  enabled: boolean;
}

function SettingsSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#111111]" />
        </div>
        <div>
          <h3 className="text-[16px] font-semibold text-[#111111]">{title}</h3>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function ToggleSetting({ label, description, defaultEnabled = false }: { label: string; description: string; defaultEnabled?: boolean }) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-[13px] font-medium text-[#111111]">{label}</p>
        <p className="text-[12px] text-[#9CA3AF]">{description}</p>
      </div>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
    </div>
  );
}

export function SettingsTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-3xl"
    >
      {/* Profile Settings */}
      <SettingsSection title="Profile" icon={User}>
        <div className="space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-white text-[20px] font-bold">
              NV
            </div>
            <div>
              <p className="text-[16px] font-semibold text-[#111111]">Neuraya Team</p>
              <p className="text-[13px] text-[#9CA3AF]">Project Sentinel Admin</p>
              <Button variant="outline" size="sm" className="h-8 mt-2 text-[11px] rounded-lg border-[#E5E5E5]">
                Change Avatar
              </Button>
            </div>
          </div>
          <Separator className="bg-[#E5E5E5]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">First Name</Label>
              <Input defaultValue="Neuraya" className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent focus:border-[#E5E5E5] focus:bg-white rounded-lg text-[13px]" />
            </div>
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">Team</Label>
              <Input defaultValue="Neuraya" className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent focus:border-[#E5E5E5] focus:bg-white rounded-lg text-[13px]" />
            </div>
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">Email</Label>
              <Input defaultValue="team@neuraya.io" className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent focus:border-[#E5E5E5] focus:bg-white rounded-lg text-[13px]" />
            </div>
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">Institution</Label>
              <Input defaultValue="Jc Bose University of Science & Technology YMCA" disabled className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent rounded-lg text-[13px] text-[#9CA3AF]" />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button className="h-9 px-5 bg-black hover:bg-[#333333] text-white rounded-lg text-[12px] font-semibold gap-1.5">
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </Button>
          </div>
        </div>
      </SettingsSection>

      {/* Notification Settings */}
      <SettingsSection title="Notifications" icon={Bell}>
        <div className="space-y-1">
          <ToggleSetting label="Critical Defect Alerts" description="Immediate notification when critical defects are detected" defaultEnabled={true} />
          <ToggleSetting label="Risk Score Changes" description="Alert when any asset health score drops below 30" defaultEnabled={true} />
          <ToggleSetting label="Weather Warnings" description="Alert when assets are in forecasted flood/storm zones" defaultEnabled={true} />
          <ToggleSetting label="Scan Completion" description="Notify when drone/satellite scans finish processing" defaultEnabled={false} />
          <ToggleSetting label="Daily Digest" description="Receive a daily summary of all detections at 8:00 AM" defaultEnabled={true} />
          <ToggleSetting label="Weekly Priority List" description="Automated weekly prioritized inspection list" defaultEnabled={true} />
        </div>
      </SettingsSection>

      {/* Security Settings */}
      <SettingsSection title="Security" icon={Shield}>
        <div className="space-y-4">
          <ToggleSetting label="Two-Factor Authentication" description="Require 2FA for all admin and engineer accounts" defaultEnabled={true} />
          <ToggleSetting label="Session Timeout" description="Auto-logout after 30 minutes of inactivity" defaultEnabled={true} />
          <ToggleSetting label="Audit Trail" description="Log all asset inspections and report downloads" defaultEnabled={true} />
          <Separator className="bg-[#E5E5E5]" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#111111]">API Key Rotation</p>
              <p className="text-[12px] text-[#9CA3AF]">Last rotated 45 days ago. Recommended: every 90 days.</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-[11px] rounded-lg border-[#E5E5E5] gap-1.5">
              <Key className="w-3.5 h-3.5" />
              Rotate Keys
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#111111]">Audit Log Export</p>
              <p className="text-[12px] text-[#9CA3AF]">Download full security audit trail</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-[11px] rounded-lg border-[#E5E5E5]">
              Export
            </Button>
          </div>
        </div>
      </SettingsSection>

      {/* System Configuration */}
      <SettingsSection title="System Configuration" icon={Monitor}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">Default Scan Interval</Label>
              <Select defaultValue="5m">
                <SelectTrigger className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent focus:border-[#E5E5E5] focus:bg-white rounded-lg text-[13px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">Every 1 minute</SelectItem>
                  <SelectItem value="5m">Every 5 minutes</SelectItem>
                  <SelectItem value="15m">Every 15 minutes</SelectItem>
                  <SelectItem value="30m">Every 30 minutes</SelectItem>
                  <SelectItem value="1h">Every hour</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[12px] font-medium text-[#6B6B6B]">Data Retention</Label>
              <Select defaultValue="90d">
                <SelectTrigger className="mt-1.5 h-10 bg-[#F5F5F0] border-transparent focus:border-[#E5E5E5] focus:bg-white rounded-lg text-[13px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30d">30 days</SelectItem>
                  <SelectItem value="90d">90 days</SelectItem>
                  <SelectItem value="180d">180 days</SelectItem>
                  <SelectItem value="1y">1 year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <ToggleSetting label="CV Auto-Annotation" description="Automatically annotate defects on uploaded images" defaultEnabled={true} />
          <ToggleSetting label="Predictive Failure Alerts" description="Alert when failure probability exceeds threshold" defaultEnabled={true} />
          <ToggleSetting label="Sensor Anomaly Detection" description="Autoencoder-based real-time sensor outlier detection" defaultEnabled={true} />
        </div>
      </SettingsSection>

      {/* Integrations */}
      <SettingsSection title="Integrations" icon={Webhook}>
        <div className="space-y-3">
          {[
            { name: 'ISRO Satellite Feed', description: 'SAR + Optical imagery for bridge and road monitoring', status: 'connected' as const },
            { name: 'Weather API', description: 'Rainfall, temperature, humidity, wind forecast data', status: 'connected' as const },
            { name: 'Drone Service', description: 'Automated drone survey scheduling and data ingestion', status: 'connected' as const },
            { name: 'GIS Platform', description: 'Spatial analysis and digital twin mapping', status: 'disconnected' as const },
            { name: 'Public Complaint Portal', description: 'Crowdsourced infrastructure issue reports', status: 'connected' as const },
          ].map((integration) => (
            <div key={integration.name} className="flex items-center justify-between p-3 border border-[#F5F5F0] rounded-xl hover:bg-[#FAFAF8] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: integration.status === 'connected' ? '#22C55E' : '#E5E5E5' }} />
                <div>
                  <p className="text-[13px] font-semibold text-[#111111]">{integration.name}</p>
                  <p className="text-[11px] text-[#9CA3AF]">{integration.description}</p>
                </div>
              </div>
              <Button
                variant={integration.status === 'connected' ? 'outline' : 'default'}
                size="sm"
                className={`h-8 text-[11px] rounded-lg gap-1.5 ${
                  integration.status === 'connected'
                    ? 'border-[#E5E5E5] text-[#6B6B6B]'
                    : 'bg-black hover:bg-[#333333] text-white'
                }`}
              >
                {integration.status === 'connected' ? 'Configure' : 'Connect'}
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
      </SettingsSection>
    </motion.div>
  );
}
