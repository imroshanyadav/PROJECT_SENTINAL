'use client';

import { motion } from 'framer-motion';
import {
  Server,
  HardDrive,
  Wifi,
  Shield,
  Cloud,
  Cpu,
  Thermometer,
  ArrowUpRight,
  Search,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const infrastructureCategories = [
  { name: 'Servers', count: 842, healthy: 812, icon: Server, color: '#111111' },
  { name: 'Storage', count: 521, healthy: 498, icon: HardDrive, color: '#14B8A6' },
  { name: 'Network', count: 634, healthy: 621, icon: Wifi, color: '#F59E0B' },
  { name: 'Security', count: 389, healthy: 375, icon: Shield, color: '#EF4444' },
  { name: 'Cloud', count: 461, healthy: 453, icon: Cloud, color: '#6B6B6B' },
];

const assets = [
  {
    name: 'web-prod-01',
    type: 'Server',
    status: 'healthy' as const,
    cpu: 62,
    memory: 74,
    uptime: '99.98%',
    region: 'US-East',
    lastScan: '2m ago',
  },
  {
    name: 'db-primary-01',
    type: 'Server',
    status: 'warning' as const,
    cpu: 89,
    memory: 92,
    uptime: '99.91%',
    region: 'US-East',
    lastScan: '5m ago',
  },
  {
    name: 'cache-redis-03',
    type: 'Server',
    status: 'healthy' as const,
    cpu: 35,
    memory: 68,
    uptime: '99.99%',
    region: 'EU-West',
    lastScan: '1m ago',
  },
  {
    name: 'storage-san-01',
    type: 'Storage',
    status: 'critical' as const,
    cpu: 45,
    memory: 55,
    uptime: '98.20%',
    region: 'US-West',
    lastScan: '8m ago',
  },
  {
    name: 'lb-haproxy-02',
    type: 'Network',
    status: 'healthy' as const,
    cpu: 28,
    memory: 42,
    uptime: '99.99%',
    region: 'US-East',
    lastScan: '3m ago',
  },
  {
    name: 'fw-palo-01',
    type: 'Security',
    status: 'healthy' as const,
    cpu: 22,
    memory: 38,
    uptime: '100%',
    region: 'US-East',
    lastScan: '1m ago',
  },
  {
    name: 'k8s-worker-07',
    type: 'Cloud',
    status: 'healthy' as const,
    cpu: 71,
    memory: 82,
    uptime: '99.95%',
    region: 'AP-South',
    lastScan: '4m ago',
  },
  {
    name: 'cdn-edge-12',
    type: 'Network',
    status: 'warning' as const,
    cpu: 78,
    memory: 65,
    uptime: '99.87%',
    region: 'EU-West',
    lastScan: '6m ago',
  },
  {
    name: 'api-gateway-01',
    type: 'Server',
    status: 'healthy' as const,
    cpu: 54,
    memory: 61,
    uptime: '99.97%',
    region: 'US-East',
    lastScan: '2m ago',
  },
];

const capacityTrend = [
  { day: 'Mon', cpu: 68, memory: 72, storage: 55 },
  { day: 'Tue', cpu: 72, memory: 74, storage: 56 },
  { day: 'Wed', cpu: 65, memory: 70, storage: 58 },
  { day: 'Thu', cpu: 78, memory: 76, storage: 59 },
  { day: 'Fri', cpu: 82, memory: 78, storage: 60 },
  { day: 'Sat', cpu: 55, memory: 65, storage: 61 },
  { day: 'Sun', cpu: 48, memory: 62, storage: 61 },
];

const statusColors = {
  healthy: { bg: 'bg-[#F0FDF4]', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
  warning: { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]', dot: 'bg-[#F59E0B]' },
  critical: { bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]', dot: 'bg-[#EF4444]' },
};

export function InfrastructureTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {infrastructureCategories.map((cat) => {
          const Icon = cat.icon;
          const healthPct = Math.round((cat.healthy / cat.count) * 100);
          return (
            <motion.div
              key={cat.name}
              variants={itemVariants}
              className="bg-white border border-[#E5E5E5] rounded-2xl p-4 hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}10` }}
                >
                  <Icon className="w-4 h-4" style={{ color: cat.color }} />
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-[24px] font-bold text-[#111111] leading-none">{cat.count}</p>
              <p className="text-[12px] text-[#9CA3AF] mt-1">{cat.name}</p>
              <div className="mt-3 pt-3 border-t border-[#F5F5F0]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6B6B6B]">Health</span>
                  <span className="font-semibold text-[#22C55E]">{healthPct}%</span>
                </div>
                <div className="h-1.5 bg-[#F5F5F0] rounded-full mt-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${healthPct}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-full bg-[#22C55E] rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Capacity Trend + Filter Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Capacity Trends</h3>
              <p className="text-[13px] text-[#9CA3AF]">Weekly resource utilization</p>
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: 'CPU', color: '#111111' },
                { label: 'Memory', color: '#14B8A6' },
                { label: 'Storage', color: '#F59E0B' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[11px] font-medium text-[#6B6B6B]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={capacityTrend}>
              <defs>
                <linearGradient id="cpuCapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memCapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="cpu" name="CPU" stroke="#111111" strokeWidth={2} fill="url(#cpuCapGrad)" />
              <Area type="monotone" dataKey="memory" name="Memory" stroke="#14B8A6" strokeWidth={2} fill="url(#memCapGrad)" />
              <Area type="monotone" dataKey="storage" name="Storage" stroke="#F59E0B" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Temperature</p>
            <div className="flex items-center gap-3">
              <Thermometer className="w-5 h-5 text-[#F59E0B]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">24.3°C</p>
                <p className="text-[12px] text-[#22C55E] font-medium">Normal range</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Avg. Response Time</p>
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-[#14B8A6]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">142ms</p>
                <p className="text-[12px] text-[#22C55E] font-medium">-12ms from yesterday</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Bandwidth Usage</p>
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-[#111111]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">4.2 Gbps</p>
                <p className="text-[12px] text-[#6B6B6B] font-medium">of 10 Gbps capacity</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Asset Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#111111]">Asset Inventory</h3>
            <p className="text-[13px] text-[#9CA3AF]">2,847 assets across all regions</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#E5E5E5] text-[12px] gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#E5E5E5] text-[12px] gap-1.5">
              <Search className="w-3.5 h-3.5" />
              Search
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E5E5]">
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Asset</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Type</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Status</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">CPU</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Memory</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Uptime</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Region</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3">Last Scan</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => (
                <tr key={asset.name} className="border-b border-[#F5F5F0] last:border-0 hover:bg-[#FAFAF8] transition-colors">
                  <td className="py-3 pr-4">
                    <span className="text-[13px] font-medium text-[#111111] font-mono">{asset.name}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[12px] text-[#6B6B6B]">{asset.type}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusColors[asset.status].bg} ${statusColors[asset.status].text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusColors[asset.status].dot}`} />
                      {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${asset.cpu > 80 ? 'bg-[#EF4444]' : asset.cpu > 60 ? 'bg-[#F59E0B]' : 'bg-[#22C55E]'}`} style={{ width: `${asset.cpu}%` }} />
                      </div>
                      <span className="text-[12px] font-medium text-[#111111] w-8">{asset.cpu}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${asset.memory > 80 ? 'bg-[#EF4444]' : asset.memory > 60 ? 'bg-[#F59E0B]' : 'bg-[#22C55E]'}`} style={{ width: `${asset.memory}%` }} />
                      </div>
                      <span className="text-[12px] font-medium text-[#111111] w-8">{asset.memory}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[12px] font-medium text-[#111111]">{asset.uptime}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[12px] text-[#6B6B6B]">{asset.region}</span>
                  </td>
                  <td className="py-3">
                    <span className="text-[12px] text-[#9CA3AF]">{asset.lastScan}</span>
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
