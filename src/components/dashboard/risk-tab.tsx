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
  overallScore: 42,
  trend: '+3.2',
  trendDirection: 'down' as const,
  lastAssessment: '12 min ago',
  aiConfidence: 89,
};

// Radar chart data - Health Score dimensions
const radarData = [
  { subject: 'Visual Condition', A: 72, fullMark: 100 },
  { subject: 'Sensor Anomalies', A: 58, fullMark: 100 },
  { subject: 'Environmental', A: 45, fullMark: 100 },
  { subject: 'Age & Material', A: 62, fullMark: 100 },
  { subject: 'Maintenance History', A: 78, fullMark: 100 },
  { subject: 'Traffic / Load', A: 55, fullMark: 100 },
];

// Risk categories bar chart
const riskCategories = [
  { name: 'Structural Fatigue', score: 82, count: 34 },
  { name: 'Corrosion', score: 68, count: 28 },
  { name: 'Environmental Stress', score: 59, count: 45 },
  { name: 'Material Degradation', score: 48, count: 19 },
  { name: 'Overload Risk', score: 35, count: 12 },
  { name: 'Foundation Issues', score: 22, count: 7 },
];

// Top defects with AI remediation
const defects = [
  {
    id: 'BR-0247-P3',
    title: 'Longitudinal crack on bridge support beam',
    severity: 'critical' as const,
    healthScore: 28,
    affected: 'Bridge BR-0247',
    status: 'active' as const,
    aiRecommendation: 'Immediate inspection required. Estimated repair cost: $12,000. Recommend load restriction until structural assessment is complete. U-Net model measures crack at 0.8m x 15mm width.',
  },
  {
    id: 'RB-15-DECK',
    title: 'Steel corrosion on railway bridge deck plates',
    severity: 'critical' as const,
    healthScore: 35,
    affected: 'Railway Bridge RB-15',
    status: 'monitoring' as const,
    aiRecommendation: 'Schedule protective coating renewal within 30 days. Multi-spectral analysis shows 15% section loss. Estimated repair: $85,000. Failure probability at 90-day horizon: 62%.',
  },
  {
    id: 'NH48-POT',
    title: 'Severe pothole cluster on national highway',
    severity: 'high' as const,
    healthScore: 52,
    affected: 'NH-48 Km 120-125',
    status: 'scheduled' as const,
    aiRecommendation: 'Prioritize patching of 4 severe potholes (depth >8cm) within 48 hours. Monitor 8 moderate potholes for expansion. Estimated cost: $3,200 for emergency patch.',
  },
  {
    id: 'RT-044-TRK',
    title: 'Track geometry defect with gauge deviation',
    severity: 'high' as const,
    healthScore: 22,
    affected: 'Railway RW-044',
    status: 'active' as const,
    aiRecommendation: 'Speed restriction to 40 km/h immediately. Tamping and leveling required within 72 hours. LiDAR data shows 8mm vertical irregularity. Safety risk to passenger services.',
  },
  {
    id: 'DU-03-GATE',
    title: 'Spillway gate bearing failure signature',
    severity: 'medium' as const,
    healthScore: 58,
    affected: 'Dam DU-03',
    status: 'monitoring' as const,
    aiRecommendation: 'Increase vibration monitoring frequency to 5-min intervals. Plan gate inspection during next low-flow window. Thermal imaging shows bearing temp 32C above normal. Remaining useful life: ~6 months at current rate.',
  },
];

const sevStyles = {
  critical: 'bg-[#FEF2F2] text-[#EF4444]',
  high: 'bg-[#FFFBEB] text-[#F59E0B]',
  medium: 'bg-[#F0FDFA] text-[#14B8A6]',
  low: 'bg-[#F5F5F0] text-[#6B6B6B]',
};

const statusStyles = {
  active: 'bg-[#FEF2F2] text-[#EF4444]',
  monitoring: 'bg-[#FFFBEB] text-[#F59E0B]',
  scheduled: 'bg-[#F0FDFA] text-[#14B8A6]',
  resolved: 'bg-[#F0FDF4] text-[#22C55E]',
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
                stroke={riskOverview.overallScore >= 76 ? '#22C55E' : riskOverview.overallScore >= 51 ? '#F59E0B' : '#EF4444'}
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
          <p className="text-[16px] font-semibold text-[#111111]">Avg Infrastructure Health</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#EF4444]" />
            <span className="text-[12px] text-[#EF4444] font-medium">High Risk Zone</span>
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
              <h3 className="text-[16px] font-semibold text-[#111111]">Health Score Dimensions</h3>
              <p className="text-[13px] text-[#9CA3AF]">Multi-factor risk analysis</p>
            </div>
            <Brain className="w-4 h-4 text-[#14B8A6]" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E5E5E5" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B6B6B', fontSize: 10 }} />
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
                AI Prediction Confidence
              </p>
            </div>
            <p className="text-[40px] font-bold leading-none">{riskOverview.aiConfidence}%</p>
            <p className="text-[12px] text-[#9CA3AF] mt-2">
              Based on 10,247 assets and 6 data sources analyzed in real-time
            </p>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Priority Summary
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Critical (Score 0-30)</span>
              <span className="text-[14px] font-bold text-[#EF4444]">23</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">High (Score 31-50)</span>
              <span className="text-[14px] font-bold text-[#F59E0B]">147</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Medium (Score 51-75)</span>
              <span className="text-[14px] font-bold text-[#111111]">4.2 days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#6B6B6B]">Low (Score 76-100)</span>
              <span className="text-[14px] font-bold text-[#22C55E]">87%</span>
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
            <p className="text-[13px] text-[#9CA3AF]">Infrastructure risk areas ranked by severity</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={riskCategories} layout="vertical" barSize={16}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" horizontal={false} />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[0, 100]} />
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B6B6B', fontSize: 12 }} width={130} />
            <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
            <Bar dataKey="score" name="Risk Score" radius={[0, 6, 6, 0]}>
              {riskCategories.map((entry, index) => (
                <Cell key={index} fill={getBarColor(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Defect Table with AI Remediation */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">
              Top AI-Flagged Defects
            </h3>
            <p className="text-[13px] text-[#9CA3AF]">
              Prioritized by health score with AI remediation recommendations
            </p>
          </div>
          <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#E5E5E5] text-[12px] gap-1.5">
            <ExternalLink className="w-3.5 h-3.5" />
            Full Report
          </Button>
        </div>
        <div className="space-y-3">
          {defects.map((defect) => (
            <div
              key={defect.id}
              className="border border-[#F5F5F0] rounded-xl p-4 hover:bg-[#FAFAF8] transition-colors group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-mono font-semibold text-[#111111]">{defect.id}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sevStyles[defect.severity]}`}>
                    {defect.severity.toUpperCase()}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusStyles[defect.status]}`}>
                    {defect.status.charAt(0).toUpperCase() + defect.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] text-[#9CA3AF]">Health</span>
                  <span className={`text-[14px] font-bold ${defect.healthScore <= 30 ? 'text-[#EF4444]' : defect.healthScore <= 50 ? 'text-[#F59E0B]' : 'text-[#22C55E]'}`}>
                    {defect.healthScore}
                  </span>
                </div>
              </div>
              <h4 className="text-[14px] font-semibold text-[#111111] mb-1.5">{defect.title}</h4>
              <div className="flex items-start gap-2 bg-[#F5F5F0] rounded-lg p-3">
                <Brain className="w-3.5 h-3.5 text-[#14B8A6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold text-[#14B8A6] mb-0.5">AI RECOMMENDATION</p>
                  <p className="text-[12px] text-[#6B6B6B] leading-relaxed">{defect.aiRecommendation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[11px] text-[#9CA3AF]">Asset: {defect.affected}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
