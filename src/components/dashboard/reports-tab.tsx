'use client';

import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Calendar,
  Clock,
  Plus,
  BarChart3,
  ShieldAlert,
  Activity,
  FileBarChart,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

type ReportStatus = 'completed' | 'generating' | 'scheduled' | 'failed';

type ReportFormat = 'PDF' | 'CSV' | 'JSON';

interface Report {
  id: string;
  title: string;
  description: string;
  type: string;
  format: ReportFormat;
  status: ReportStatus;
  createdAt: string;
  size?: string;
  author: string;
}

const reports: Report[] = [
  {
    id: 'RPT-001',
    title: 'Bridge BR-0247 Inspection Report',
    description: 'AI-generated structural inspection with annotated defects and repair cost estimate',
    type: 'Inspection',
    format: 'PDF',
    status: 'completed',
    createdAt: 'Today, 9:00 AM',
    size: '3.8 MB',
    author: 'AI Engine',
  },
  {
    id: 'RPT-002',
    title: 'District 5 Risk Assessment',
    description: 'Comprehensive risk ranking of all 340 assets with priority matrix',
    type: 'Risk',
    format: 'PDF',
    status: 'completed',
    createdAt: 'Today, 8:30 AM',
    size: '5.2 MB',
    author: 'AI Engine',
  },
  {
    id: 'RPT-003',
    title: 'Weekly Defect Detection Summary',
    description: 'All AI-detected defects across 10,247 assets with severity classification',
    type: 'Analytics',
    format: 'CSV',
    status: 'generating',
    createdAt: 'Today, 10:15 AM',
    author: 'Aarav Sharma',
  },
  {
    id: 'RPT-004',
    title: 'NH-48 Highway Corridor Report',
    description: 'Pavement condition index, pothole mapping, and repair prioritization',
    type: 'Inspection',
    format: 'PDF',
    status: 'completed',
    createdAt: 'Yesterday, 5:00 PM',
    size: '12.4 MB',
    author: 'AI Engine',
  },
  {
    id: 'RPT-005',
    title: 'Monthly Cost Savings Analysis',
    description: 'Predictive vs reactive maintenance cost comparison ($4.2M saved this month)',
    type: 'Finance',
    format: 'CSV',
    status: 'completed',
    createdAt: 'Yesterday, 2:00 PM',
    size: '890 KB',
    author: 'System',
  },
  {
    id: 'RPT-006',
    title: 'Railway Section 7 Corridor Scan',
    description: 'Drone-based LiDAR and visual scan of 47km railway track',
    type: 'Inspection',
    format: 'PDF',
    status: 'scheduled',
    createdAt: 'Tomorrow, 9:00 AM',
    author: 'System',
  },
  {
    id: 'RPT-007',
    title: 'Raw Sensor Data Export',
    description: 'IoT sensor readings for custom analysis and external model validation',
    type: 'Data',
    format: 'JSON',
    status: 'failed',
    createdAt: '2 days ago',
    author: 'Priya Patel',
  },
];

const typeIcons: Record<string, React.ElementType> = {
  Inspection: Activity,
  Risk: ShieldAlert,
  Analytics: BarChart3,
  Finance: FileBarChart,
  Data: FileText,
};

const typeColors: Record<string, string> = {
  Inspection: '#22C55E',
  Risk: '#EF4444',
  Analytics: '#111111',
  Finance: '#14B8A6',
  Data: '#9CA3AF',
};

const statusStyles: Record<ReportStatus, { label: string; class: string }> = {
  completed: { label: 'Completed', class: 'bg-[#F0FDF4] text-[#22C55E]' },
  generating: { label: 'Generating', class: 'bg-[#FFFBEB] text-[#F59E0B]' },
  scheduled: { label: 'Scheduled', class: 'bg-[#F0FDFA] text-[#14B8A6]' },
  failed: { label: 'Failed', class: 'bg-[#FEF2F2] text-[#EF4444]' },
};

const formatStyles: Record<ReportFormat, string> = {
  PDF: 'bg-[#FEF2F2] text-[#EF4444]',
  CSV: 'bg-[#F0FDFA] text-[#14B8A6]',
  JSON: 'bg-[#F5F5F0] text-[#6B6B6B]',
};

// Scheduled reports
const scheduledReports = [
  { name: 'Weekly Infrastructure Digest', schedule: 'Every Monday, 9:00 AM', lastRun: '2 days ago', nextRun: 'In 5 days' },
  { name: 'Daily Defect Summary', schedule: 'Daily, 6:00 AM', lastRun: '4 hours ago', nextRun: 'In 20 hours' },
  { name: 'Monthly Risk Ranking Report', schedule: '1st of each month', lastRun: '28 days ago', nextRun: 'In 3 days' },
];

export function ReportsTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Quick Generate Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: 'Generate Inspection Report', desc: 'AI-annotated defect report with costs', icon: Activity, color: '#22C55E' },
          { title: 'Generate Risk Assessment', desc: 'Health scores & priority ranking', icon: ShieldAlert, color: '#EF4444' },
          { title: 'Generate Analytics Report', desc: 'Model accuracy & cost savings', icon: BarChart3, color: '#111111' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="bg-white border border-[#E5E5E5] rounded-2xl p-5 hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}12` }}>
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-[#111111]">{item.title}</h3>
                  <p className="text-[12px] text-[#9CA3AF]">{item.desc}</p>
                </div>
              </div>
              <Button className="w-full h-9 bg-black hover:bg-[#333333] text-white rounded-lg text-[12px] font-semibold gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                Generate
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Scheduled Reports */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">Scheduled Reports</h3>
            <p className="text-[13px] text-[#9CA3AF]">Automated report generation</p>
          </div>
          <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#E5E5E5] text-[12px] gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            New Schedule
          </Button>
        </div>
        <div className="space-y-3">
          {scheduledReports.map((report) => (
            <div key={report.name} className="flex items-center justify-between p-3 border border-[#F5F5F0] rounded-xl hover:bg-[#FAFAF8] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-[#6B6B6B]" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#111111]">{report.name}</p>
                  <p className="text-[11px] text-[#9CA3AF]">{report.schedule}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#14B8A6] font-medium">Next: {report.nextRun}</p>
                <p className="text-[11px] text-[#9CA3AF]">Last: {report.lastRun}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Report List */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">All Reports</h3>
            <p className="text-[13px] text-[#9CA3AF]">Generated and archived reports</p>
          </div>
        </div>
        <div className="space-y-3">
          {reports.map((report) => {
            const Icon = typeIcons[report.type] || FileText;
            const color = typeColors[report.type] || '#6B6B6B';
            const statStyle = statusStyles[report.status];
            return (
              <div
                key={report.id}
                className="flex items-center gap-4 p-4 border border-[#F5F5F0] rounded-xl hover:bg-[#FAFAF8] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}12` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-[#9CA3AF]">{report.id}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statStyle.class}`}>
                      {statStyle.label}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${formatStyles[report.format]}`}>
                      {report.format}
                    </span>
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#111111] truncate">{report.title}</h4>
                  <p className="text-[12px] text-[#9CA3AF] truncate">{report.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-[11px] text-[#9CA3AF] mb-1">
                    <Clock className="w-3 h-3" />
                    {report.createdAt}
                  </div>
                  {report.size && (
                    <p className="text-[11px] text-[#9CA3AF]">{report.size}</p>
                  )}
                  {report.status === 'completed' && (
                    <Button variant="outline" size="sm" className="h-7 mt-2 text-[10px] rounded-md border-[#E5E5E5] gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download className="w-3 h-3" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
