'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Server,
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Zap,
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// KPI Card data
const kpiCards = [
  {
    label: 'Infrastructure Health',
    value: '98.2%',
    change: '+1.4%',
    trend: 'up' as const,
    icon: Activity,
    color: '#22C55E',
    bgColor: 'bg-[#F0FDF4]',
  },
  {
    label: 'Active Assets',
    value: '2,847',
    change: '+126',
    trend: 'up' as const,
    icon: Server,
    color: '#14B8A6',
    bgColor: 'bg-[#F0FDFA]',
  },
  {
    label: 'Security Score',
    value: '94',
    change: '-2',
    trend: 'down' as const,
    icon: ShieldCheck,
    color: '#111111',
    bgColor: 'bg-[#F5F5F0]',
  },
  {
    label: 'Open Incidents',
    value: '7',
    change: '-3',
    trend: 'up' as const,
    icon: AlertTriangle,
    color: '#EF4444',
    bgColor: 'bg-[#FEF2F2]',
  },
];

// Area chart data - System Performance
const performanceData = [
  { time: '00:00', cpu: 45, memory: 62, network: 38 },
  { time: '03:00', cpu: 38, memory: 58, network: 32 },
  { time: '06:00', cpu: 52, memory: 65, network: 45 },
  { time: '09:00', cpu: 78, memory: 72, network: 68 },
  { time: '12:00', cpu: 85, memory: 78, network: 72 },
  { time: '15:00', cpu: 72, memory: 74, network: 65 },
  { time: '18:00', cpu: 65, memory: 70, network: 58 },
  { time: '21:00', cpu: 48, memory: 64, network: 42 },
];

// Bar chart data - Alert distribution
const alertDistribution = [
  { name: 'Mon', critical: 2, warning: 5, info: 12 },
  { name: 'Tue', critical: 1, warning: 8, info: 15 },
  { name: 'Wed', critical: 4, warning: 3, info: 9 },
  { name: 'Thu', critical: 0, warning: 6, info: 11 },
  { name: 'Fri', critical: 3, warning: 4, info: 14 },
  { name: 'Sat', critical: 1, warning: 2, info: 7 },
  { name: 'Sun', critical: 0, warning: 1, info: 5 },
];

// Pie chart data - Asset Distribution
const assetDistribution = [
  { name: 'Servers', value: 842, color: '#111111' },
  { name: 'Network', value: 634, color: '#14B8A6' },
  { name: 'Storage', value: 521, color: '#F59E0B' },
  { name: 'Security', value: 389, color: '#9CA3AF' },
  { name: 'Other', value: 461, color: '#E5E5E5' },
];

// Activity Feed
const activityFeed = [
  {
    time: '2 min ago',
    title: 'Auto-scaling triggered',
    description: 'Added 3 instances to web-cluster-prod',
    status: 'success' as const,
  },
  {
    time: '8 min ago',
    title: 'Security patch deployed',
    description: 'CVE-2024-3891 patched on 12 servers',
    status: 'success' as const,
  },
  {
    time: '15 min ago',
    title: 'High CPU utilization detected',
    description: 'db-primary-01 CPU at 92% for 5 minutes',
    status: 'warning' as const,
  },
  {
    time: '23 min ago',
    title: 'Backup completed',
    description: 'Full backup of data-center-alpha completed',
    status: 'success' as const,
  },
  {
    time: '31 min ago',
    title: 'Certificate expiry warning',
    description: 'api.sentinel.io cert expires in 14 days',
    status: 'danger' as const,
  },
  {
    time: '45 min ago',
    title: 'Network latency spike',
    description: 'East region latency increased to 45ms',
    status: 'warning' as const,
  },
];

// Recent Alerts
const recentAlerts = [
  { severity: 'critical' as const, title: 'Database connection pool exhausted', source: 'db-primary-01', time: '3 min ago' },
  { severity: 'critical' as const, title: 'SSL certificate verification failed', source: 'api-gateway-02', time: '12 min ago' },
  { severity: 'warning' as const, title: 'Disk usage exceeds 85%', source: 'storage-node-05', time: '18 min ago' },
  { severity: 'warning' as const, title: 'Memory pressure detected', source: 'app-server-03', time: '25 min ago' },
  { severity: 'info' as const, title: 'Scheduled maintenance window', source: 'system', time: '1 hr ago' },
];

// Top Risks
const topRisks = [
  { name: 'Unpatched vulnerabilities', score: 78, level: 'High' },
  { name: 'Configuration drift', score: 65, level: 'Medium' },
  { name: 'Compliance gaps (SOC2)', score: 52, level: 'Medium' },
  { name: 'Single points of failure', score: 41, level: 'Low' },
];

const statusIcon = {
  success: <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />,
  warning: <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />,
  danger: <XCircle className="w-4 h-4 text-[#EF4444]" />,
};

const severityStyles = {
  critical: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
  warning: 'bg-[#FFFBEB] text-[#F59E0B] border-[#FDE68A]',
  info: 'bg-[#F0FDFA] text-[#14B8A6] border-[#99F6E4]',
};

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-xl px-3 py-2.5 shadow-lg">
      <p className="text-[11px] font-semibold text-[#9CA3AF] mb-1.5">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-[12px]">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[#6B6B6B]">{entry.name}:</span>
          <span className="font-semibold text-[#111111]">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export function OverviewTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              variants={itemVariants}
              className="bg-white border border-[#E5E5E5] rounded-2xl p-5 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${kpi.bgColor} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-5 h-5" style={{ color: kpi.color }} />
                </div>
                <div
                  className={`flex items-center gap-0.5 text-[12px] font-semibold ${
                    kpi.trend === 'up' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                  } ${kpi.label === 'Open Incidents' && kpi.trend === 'up' ? 'text-[#22C55E]' : ''}
                `}
                >
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  {kpi.change}
                </div>
              </div>
              <p className="text-[36px] font-bold text-[#111111] leading-none mb-1">
                {kpi.value}
              </p>
              <p className="text-[13px] text-[#9CA3AF] font-normal">{kpi.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Performance Chart - 2 columns */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">System Performance</h3>
              <p className="text-[13px] text-[#9CA3AF]">Resource utilization over 24h</p>
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: 'CPU', color: '#111111' },
                { label: 'Memory', color: '#14B8A6' },
                { label: 'Network', color: '#F59E0B' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[11px] font-medium text-[#6B6B6B]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 11 }}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="cpu"
                name="CPU"
                stroke="#111111"
                strokeWidth={2}
                fill="url(#cpuGrad)"
              />
              <Area
                type="monotone"
                dataKey="memory"
                name="Memory"
                stroke="#14B8A6"
                strokeWidth={2}
                fill="url(#memGrad)"
              />
              <Area
                type="monotone"
                dataKey="network"
                name="Network"
                stroke="#F59E0B"
                strokeWidth={2}
                fill="url(#netGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Asset Distribution Pie - 1 column */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-[#111111]">Asset Distribution</h3>
            <p className="text-[13px] text-[#9CA3AF]">2,847 total assets monitored</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={assetDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {assetDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2.5 mt-2">
            {assetDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[12px] text-[#6B6B6B]">{item.name}</span>
                </div>
                <span className="text-[12px] font-semibold text-[#111111]">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Second Row: Alert Distribution + Activity + Top Risks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Alert Distribution Bar Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-[#111111]">Alert Distribution</h3>
            <p className="text-[13px] text-[#9CA3AF]">Weekly alert breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={alertDistribution} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 11 }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E5E5',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="critical" name="Critical" fill="#EF4444" radius={[3, 3, 0, 0]} barSize={8} />
              <Bar dataKey="warning" name="Warning" fill="#F59E0B" radius={[3, 3, 0, 0]} barSize={8} />
              <Bar dataKey="info" name="Info" fill="#14B8A6" radius={[3, 3, 0, 0]} barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Activity Feed</h3>
              <p className="text-[13px] text-[#9CA3AF]">Latest system events</p>
            </div>
            <button className="text-[12px] font-medium text-[#111111] hover:underline cursor-pointer">
              View all
            </button>
          </div>
          <div className="space-y-3 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
            {activityFeed.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-[#F5F5F0] transition-colors"
              >
                {statusIcon[activity.status]}
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-[#111111] leading-tight">
                    {activity.title}
                  </p>
                  <p className="text-[11px] text-[#9CA3AF] mt-0.5 leading-tight">
                    {activity.description}
                  </p>
                </div>
                <span className="text-[10px] text-[#9CA3AF] whitespace-nowrap mt-0.5">
                  {activity.time}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Risks */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Top Risks</h3>
              <p className="text-[13px] text-[#9CA3AF]">AI-identified risk factors</p>
            </div>
            <Zap className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="space-y-4">
            {topRisks.map((risk) => (
              <div key={risk.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] font-medium text-[#111111]">
                    {risk.name}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      risk.level === 'High'
                        ? 'bg-[#FEF2F2] text-[#EF4444]'
                        : risk.level === 'Medium'
                        ? 'bg-[#FFFBEB] text-[#F59E0B]'
                        : 'bg-[#F0FDFA] text-[#14B8A6]'
                    }`}
                  >
                    {risk.level}
                  </span>
                </div>
                <div className="relative h-2 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${risk.score}%` }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    className={`absolute inset-y-0 left-0 rounded-full ${
                      risk.score >= 70
                        ? 'bg-[#EF4444]'
                        : risk.score >= 50
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#14B8A6]'
                    }`}
                  />
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-1">Risk score: {risk.score}/100</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Alerts Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">Recent Alerts</h3>
            <p className="text-[13px] text-[#9CA3AF]">Latest system alerts requiring attention</p>
          </div>
          <button className="text-[12px] font-medium text-[#111111] hover:underline cursor-pointer">
            View all alerts
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E5E5]">
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">
                  Severity
                </th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">
                  Alert
                </th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">
                  Source
                </th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {recentAlerts.map((alert, index) => (
                <tr
                  key={index}
                  className="border-b border-[#F5F5F0] last:border-0 hover:bg-[#FAFAF8] transition-colors"
                >
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                        severityStyles[alert.severity]
                      }`}
                    >
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[13px] font-medium text-[#111111]">
                      {alert.title}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[13px] text-[#6B6B6B] font-mono">
                      {alert.source}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5 text-[12px] text-[#9CA3AF]">
                      <Clock className="w-3 h-3" />
                      {alert.time}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
