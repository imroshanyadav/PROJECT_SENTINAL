'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Globe,
  Clock,
  Users,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Bar,
  ComposedChart,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// Performance metrics KPIs
const perfKpis = [
  { label: 'Avg Response Time', value: '142ms', change: '-12ms', trend: 'up' as const, icon: Clock, color: '#14B8A6' },
  { label: 'Error Rate', value: '0.23%', change: '-0.08%', trend: 'up' as const, icon: Zap, color: '#22C55E' },
  { label: 'Throughput', value: '24.8K', change: '+2.1K', trend: 'up' as const, icon: Activity, color: '#111111' },
  { label: 'Active Users', value: '1,247', change: '+89', trend: 'up' as const, icon: Users, color: '#F59E0B' },
];

// Response time trend (30 days)
const responseTimeTrend = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  p50: 100 + Math.random() * 30,
  p95: 180 + Math.random() * 60,
  p99: 300 + Math.random() * 100,
}));

// Traffic by region
const trafficByRegion = [
  { region: 'US East', requests: 45200, errors: 89, latency: 128 },
  { region: 'US West', requests: 32100, errors: 52, latency: 145 },
  { region: 'EU West', requests: 28700, errors: 41, latency: 162 },
  { region: 'AP South', requests: 18400, errors: 28, latency: 198 },
  { region: 'AP East', requests: 12300, errors: 19, latency: 215 },
];

// Request volume over 24h
const requestVolume = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  requests: Math.round(800 + Math.sin((i - 6) * 0.3) * 600 + Math.random() * 200),
  errors: Math.round(2 + Math.random() * 5),
}));

// Top endpoints
const topEndpoints = [
  { path: '/api/v2/users', calls: '45.2K', avgTime: '89ms', errorRate: '0.12%', trend: 'up' as const },
  { path: '/api/v2/transactions', calls: '38.7K', avgTime: '156ms', errorRate: '0.31%', trend: 'down' as const },
  { path: '/api/v2/inventory', calls: '32.1K', avgTime: '112ms', errorRate: '0.18%', trend: 'up' as const },
  { path: '/api/v2/analytics', calls: '28.4K', avgTime: '234ms', errorRate: '0.45%', trend: 'up' as const },
  { path: '/api/v2/auth/token', calls: '24.8K', avgTime: '67ms', errorRate: '0.08%', trend: 'up' as const },
];

// Tech stack performance
const techStack = [
  { name: 'Nginx', latency: 12, throughput: 98, color: '#22C55E' },
  { name: 'Node.js', latency: 45, throughput: 85, color: '#111111' },
  { name: 'PostgreSQL', latency: 23, throughput: 92, color: '#14B8A6' },
  { name: 'Redis', latency: 3, throughput: 99, color: '#F59E0B' },
  { name: 'Elasticsearch', latency: 78, throughput: 76, color: '#EF4444' },
];

export function AnalyticsTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Performance KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {perfKpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              variants={itemVariants}
              className="bg-white border border-[#E5E5E5] rounded-2xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${kpi.color}12` }}>
                  <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                </div>
                <span className={`flex items-center gap-0.5 text-[12px] font-semibold ${kpi.trend === 'up' ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                  {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </span>
              </div>
              <p className="text-[28px] font-bold text-[#111111] leading-none">{kpi.value}</p>
              <p className="text-[12px] text-[#9CA3AF] mt-1">{kpi.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Response Time Trend + Request Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Response Time Trends</h3>
              <p className="text-[13px] text-[#9CA3AF]">Percentile distribution (30 days)</p>
            </div>
            <div className="flex items-center gap-3">
              {[{ label: 'P50', color: '#14B8A6' }, { label: 'P95', color: '#F59E0B' }, { label: 'P99', color: '#EF4444' }].map((p) => (
                <div key={p.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-[11px] font-medium text-[#6B6B6B]">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={responseTimeTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} interval={4} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="p50" name="P50" stroke="#14B8A6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="p95" name="P95" stroke="#F59E0B" strokeWidth={2} dot={false} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="p99" name="P99" stroke="#EF4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Request Volume (24h)</h3>
              <p className="text-[13px] text-[#9CA3AF]">Total requests and errors</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={requestVolume}>
              <defs>
                <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} interval={3} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="requests" name="Requests" stroke="#111111" strokeWidth={2} fill="url(#reqGrad)" />
              <Bar dataKey="errors" name="Errors" fill="#EF4444" barSize={8} radius={[3, 3, 0, 0]} />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Regional Performance + Top Endpoints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-[#111111]">Regional Performance</h3>
            <p className="text-[13px] text-[#9CA3AF]">Traffic distribution across regions</p>
          </div>
          <div className="space-y-4">
            {trafficByRegion.map((region) => (
              <div key={region.region}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    <span className="text-[13px] font-medium text-[#111111]">{region.region}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px]">
                    <span className="text-[#6B6B6B]">{(region.requests / 1000).toFixed(1)}K req</span>
                    <span className="text-[#6B6B6B]">{region.errors} err</span>
                    <span className={`font-semibold ${region.latency < 150 ? 'text-[#22C55E]' : region.latency < 200 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}`}>
                      {region.latency}ms
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(region.requests / 45200) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-full bg-[#111111] rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-[#111111]">Top Endpoints</h3>
            <p className="text-[13px] text-[#9CA3AF]">Most active API endpoints</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E5E5E5]">
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Endpoint</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Calls</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Avg Time</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5">Error %</th>
                </tr>
              </thead>
              <tbody>
                {topEndpoints.map((ep) => (
                  <tr key={ep.path} className="border-b border-[#F5F5F0] last:border-0">
                    <td className="py-2.5 pr-3">
                      <span className="text-[12px] font-mono text-[#111111]">{ep.path}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-right">
                      <span className="text-[12px] font-semibold text-[#111111]">{ep.calls}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-right">
                      <span className="text-[12px] text-[#6B6B6B]">{ep.avgTime}</span>
                    </td>
                    <td className="py-2.5 text-right">
                      <span className={`text-[12px] font-semibold ${parseFloat(ep.errorRate) > 0.3 ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>
                        {ep.errorRate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Tech Stack Performance */}
      <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
        <div className="mb-4">
          <h3 className="text-[16px] font-semibold text-[#111111]">Technology Stack Performance</h3>
          <p className="text-[13px] text-[#9CA3AF]">Individual service latency and throughput</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {techStack.map((tech) => (
            <div key={tech.name} className="border border-[#F5F5F0] rounded-xl p-4 hover:bg-[#FAFAF8] transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tech.color }} />
                <span className="text-[13px] font-semibold text-[#111111]">{tech.name}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#9CA3AF]">Avg Latency</span>
                  <span className="font-semibold text-[#111111]">{tech.latency}ms</span>
                </div>
                <div className="h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tech.latency}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#9CA3AF]">Throughput</span>
                  <span className="font-semibold text-[#22C55E]">{tech.throughput}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
