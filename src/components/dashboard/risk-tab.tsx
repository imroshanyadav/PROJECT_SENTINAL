'use client';

import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Brain,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// Risk score overview
const riskOverview = {
  overallScore: 72,
  trend: '+5',
  trendDirection: 'up' as const,
  lastAssessment: '12 min ago',
  aiConfidence: 94,
};

// Radar chart data
const radarData = [
  { subject: 'Security', A: 78, fullMark: 100 },
  { subject: 'Reliability', A: 85, fullMark: 100 },
  { subject: 'Compliance', A: 62, fullMark: 100 },
  { subject: 'Performance', A: 88, fullMark: 100 },
  { subject: 'Scalability', A: 71, fullMark: 100 },
  { subject: 'Disaster Recovery', A: 56, fullMark: 100 },
];

// Risk categories bar chart
const riskCategories = [
  { name: 'Vulnerabilities', score: 78, count: 23 },
  { name: 'Config Drift', score: 65, count: 15 },
  { name: 'Compliance', score: 52, count: 8 },
  { name: 'Capacity', score: 41, count: 5 },
  { name: 'Dependencies', score: 35, count: 12 },
  { name: 'Access Control', score: 29, count: 3 },
];

// Top vulnerabilities
const vulnerabilities = [
  {
    id: 'CVE-2024-3891',
    title: 'Apache Log4j2 Remote Code Execution',
    severity: 'critical' as const,
    cvss: 9.8,
    affected: 12,
    status: 'patching' as const,
    aiRecommendation: 'Apply Apache Log4j 2.17.1 patch immediately. Temporary mitigation: Set system property log4j2.formatMsgNoLookups=true.',
  },
  {
    id: 'CVE-2024-3094',
    title: 'XZ Utils Backdoor',
    severity: 'critical' as const,
    cvss: 10.0,
    affected: 5,
    status: 'investigating' as const,
    aiRecommendation: 'Downgrade xz-utils to version 5.4.x or earlier. Audit all build pipelines for compromised artifacts.',
  },
  {
    id: 'CVE-2024-27198',
    title: 'JetBrains TeamCity Auth Bypass',
    severity: 'high' as const,
    cvss: 9.8,
    affected: 2,
    status: 'patched' as const,
    aiRecommendation: 'Upgrade to TeamCity 2023.11.4. Review access logs for signs of exploitation.',
  },
  {
    id: 'CVE-2024-23897',
    title: 'Jenkins CLI Arbitrary File Read',
    severity: 'high' as const,
    cvss: 8.6,
    affected: 1,
    status: 'mitigated' as const,
    aiRecommendation: 'Disable CLI access. Upgrade to Jenkins 2.442 and LTS 2.426.3.',
  },
  {
    id: 'CVE-2024-21626',
    title: 'runc Container Escape',
    severity: 'high' as const,
    cvss: 8.6,
    affected: 8,
    status: 'patching' as const,
    aiRecommendation: 'Update runc to v1.1.12+. Verify container runtime isolation on all Kubernetes nodes.',
  },
];

const sevStyles = {
  critical: 'bg-[#FEF2F2] text-[#EF4444]',
  high: 'bg-[#FFFBEB] text-[#F59E0B]',
  medium: 'bg-[#F0FDFA] text-[#14B8A6]',
  low: 'bg-[#F5F5F0] text-[#6B6B6B]',
};

const statusStyles = {
  patching: 'bg-[#FFFBEB] text-[#F59E0B]',
  investigating: 'bg-[#FEF2F2] text-[#EF4444]',
  patched: 'bg-[#F0FDF4] text-[#22C55E]',
  mitigated: 'bg-[#F0FDFA] text-[#14B8A6]',
};

const getBarColor = (score: number) => {
  if (score >= 70) return '#EF4444';
  if (score >= 50) return '#F59E0B';
  return '#14B8A6';
};

export function RiskTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Risk Score Hero + AI Confidence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-6 flex flex-col items-center justify-center"
        >
          <div className="relative w-36 h-36 mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#F5F5F0" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={riskOverview.overallScore >= 80 ? '#22C55E' : riskOverview.overallScore >= 60 ? '#F59E0B' : '#EF4444'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(riskOverview.overallScore / 100) * 327} 327`}
                initial={{ strokeDasharray: '0 327' }}
                animate={{ strokeDasharray: `${(riskOverview.overallScore / 100) * 327} 327` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[40px] font-bold text-[#111111] leading-none">{riskOverview.overallScore}</span>
              <span className="text-[11px] text-[#9CA3AF] mt-1">/ 100</span>
            </div>
          </div>
          <p className="text-[16px] font-semibold text-[#111111]">Overall Risk Score</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="text-[12px] text-[#F59E0B] font-medium">Moderate Risk</span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-2">Last assessment: {riskOverview.lastAssessment}</p>
        </motion.div>

        {/* Radar Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Risk Dimensions</h3>
              <p className="text-[13px] text-[#9CA3AF]">Multi-factor risk analysis</p>
            </div>
            <Brain className="w-4 h-4 text-[#14B8A6]" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E5E5E5" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B6B6B', fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 9 }} />
              <Radar
                name="Score"
                dataKey="A"
                stroke="#111111"
                fill="#111111"
                fillOpacity={0.08}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* AI Confidence + Quick Stats */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="bg-black text-white rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-[#14B8A6]" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                AI Analysis Confidence
              </p>
            </div>
            <p className="text-[40px] font-bold leading-none">{riskOverview.aiConfidence}%</p>
            <p className="text-[12px] text-[#9CA3AF] mt-2">
              Based on 2,847 data points analyzed in real-time
            </p>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Quick Stats
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Vulnerabilities Found</span>
              <span className="text-[14px] font-bold text-[#EF4444]">23</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Patched (30d)</span>
              <span className="text-[14px] font-bold text-[#22C55E]">147</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Mean Time to Patch</span>
              <span className="text-[14px] font-bold text-[#111111]">4.2 days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Compliance Score</span>
              <span className="text-[14px] font-bold text-[#F59E0B]">87%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Risk Categories Bar Chart */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">Risk Categories</h3>
            <p className="text-[13px] text-[#9CA3AF]">AI-identified risk areas ranked by score</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={riskCategories} layout="vertical" barSize={16}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" horizontal={false} />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[0, 100]} />
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B6B6B', fontSize: 12 }} width={110} />
            <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
            <Bar dataKey="score" name="Risk Score" radius={[0, 6, 6, 0]}>
              {riskCategories.map((entry, index) => (
                <Cell key={index} fill={getBarColor(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Vulnerability Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">
              Top Vulnerabilities
            </h3>
            <p className="text-[13px] text-[#9CA3AF]">
              AI-prioritized vulnerabilities with remediation guidance
            </p>
          </div>
          <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#E5E5E5] text-[12px] gap-1.5">
            <ExternalLink className="w-3.5 h-3.5" />
            Full Report
          </Button>
        </div>
        <div className="space-y-3">
          {vulnerabilities.map((vuln) => (
            <div
              key={vuln.id}
              className="border border-[#F5F5F0] rounded-xl p-4 hover:bg-[#FAFAF8] transition-colors group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-mono font-semibold text-[#111111]">{vuln.id}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sevStyles[vuln.severity]}`}>
                    {vuln.severity.toUpperCase()}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusStyles[vuln.status]}`}>
                    {vuln.status.charAt(0).toUpperCase() + vuln.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] text-[#9CA3AF]">CVSS</span>
                  <span className={`text-[14px] font-bold ${vuln.cvss >= 9 ? 'text-[#EF4444]' : 'text-[#F59E0B]'}`}>
                    {vuln.cvss}
                  </span>
                </div>
              </div>
              <h4 className="text-[14px] font-semibold text-[#111111] mb-1.5">{vuln.title}</h4>
              <div className="flex items-start gap-2 bg-[#F5F5F0] rounded-lg p-3">
                <Brain className="w-3.5 h-3.5 text-[#14B8A6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold text-[#14B8A6] mb-0.5">AI RECOMMENDATION</p>
                  <p className="text-[12px] text-[#6B6B6B] leading-relaxed">{vuln.aiRecommendation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[11px] text-[#9CA3AF]">{vuln.affected} assets affected</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
