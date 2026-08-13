'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Route,
  TrainFront,
  Droplets,
  Zap,
  ArrowUpRight,
  Search,
  Filter,
  CloudRain,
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
  { name: 'Bridges & Flyovers', count: 2840, healthy: 2190, icon: Building2, color: '#111111' },
  { name: 'Roads & Highways', count: 3520, healthy: 3015, icon: Route, color: '#14B8A6' },
  { name: 'Railways & Tunnels', count: 1847, healthy: 1590, icon: TrainFront, color: '#F59E0B' },
  { name: 'Dams & Utilities', count: 892, healthy: 824, icon: Droplets, color: '#EF4444' },
  { name: 'Power Grid', count: 1148, healthy: 1078, icon: Zap, color: '#6B6B6B' },
];

const assets = [
  {
    name: 'BR-0247',
    type: 'Bridge',
    status: 'critical' as const,
    health: 28,
    failureProb: 78,
    age: '42 yrs',
    region: 'District 5',
    lastScan: '2m ago',
  },
 {
    name: 'NH-48 Km 120',
    type: 'Highway',
    status: 'warning' as const,
    health: 52,
    failureProb: 45,
    age: '18 yrs',
    region: 'District 3',
    lastScan: '15m ago',
  },
 {
    name: 'RT-009 Tunnel',
    type: 'Railway',
    status: 'warning' as const,
    health: 58,
    failureProb: 38,
    age: '35 yrs',
    region: 'District 9',
    lastScan: '1h ago',
  },
 {
    name: 'DU-03 Dam',
    type: 'Dam',
    status: 'healthy' as const,
    health: 82,
    failureProb: 8,
    age: '28 yrs',
    region: 'District 2',
    lastScan: '30m ago',
  },
 {
    name: 'BR-1183',
    type: 'Bridge',
    status: 'healthy' as const,
    health: 91,
    failureProb: 4,
    age: '8 yrs',
    region: 'District 1',
    lastScan: '5m ago',
  },
 {
    name: 'PG-204 Substation',
    type: 'Power Grid',
    status: 'healthy' as const,
    health: 88,
    failureProb: 6,
    age: '15 yrs',
    region: 'District 7',
    lastScan: '12m ago',
  },
 {
    name: 'RW-044 Bridge',
    type: 'Railway',
    status: 'critical' as const,
    health: 22,
    failureProb: 85,
    age: '55 yrs',
    region: 'District 12',
    lastScan: '8m ago',
  },
 {
    name: 'SH-12 Km 45',
    type: 'Highway',
    status: 'healthy' as const,
    health: 76,
    failureProb: 18,
    age: '12 yrs',
    region: 'District 4',
    lastScan: '25m ago',
  },
 {
    name: 'BR-0912 Overpass',
    type: 'Bridge',
    status: 'warning' as const,
    health: 48,
    failureProb: 52,
    age: '38 yrs',
    region: 'District 5',
    lastScan: '10m ago',
  },
];

const capacityTrend = [
  { day: 'Mon', sensor: 72, satellite: 45, drone: 38 },
  { day: 'Tue', sensor: 78, satellite: 52, drone: 42 },
  { day: 'Wed', sensor: 65, satellite: 48, drone: 35 },
  { day: 'Thu', sensor: 82, satellite: 55, drone: 50 },
  { day: 'Fri', sensor: 88, satellite: 60, drone: 55 },
  { day: 'Sat', sensor: 58, satellite: 40, drone: 28 },
  { day: 'Sun', sensor: 45, satellite: 35, drone: 20 },
];

const statusColors = {
  healthy: { bg: 'bg-[#F0FDF4]', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
  warning: { bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]', dot: 'bg-[#F59E0B]' },
  critical: { bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]', dot: 'bg-[#EF4444]' },
};

const getHealthColor = (val: number) => {
  if (val >= 76) return 'bg-[#22C55E]';
  if (val >= 51) return 'bg-[#F59E0B]';
  return 'bg-[#EF4444]';
};

const getFailureColor = (val: number) => {
  if (val <= 20) return 'bg-[#22C55E]';
  if (val <= 50) return 'bg-[#F59E0B]';
  return 'bg-[#EF4444]';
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
              <p className="text-[24px] font-bold text-[#111111] leading-none">{cat.count.toLocaleString()}</p>
              <p className="text-[12px] text-[#9CA3AF] mt-1">{cat.name}</p>
              <div className="mt-3 pt-3 border-t border-[#F5F5F0]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6B6B6B]">Healthy</span>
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

      {/* Data Source Coverage + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-white border border-[#E5E5E5] rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Data Source Coverage</h3>
              <p className="text-[13px] text-[#9CA3AF]">Weekly ingestion volume by source type</p>
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: 'IoT Sensors', color: '#111111' },
                { label: 'Satellite', color: '#14B8A6' },
                { label: 'Drone', color: '#F59E0B' },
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
                <linearGradient id="sensorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="satGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="sensor" name="IoT Sensors" stroke="#111111" strokeWidth={2} fill="url(#sensorGrad)" />
              <Area type="monotone" dataKey="satellite" name="Satellite" stroke="#14B8A6" strokeWidth={2} fill="url(#satGrad)" />
              <Area type="monotone" dataKey="drone" name="Drone" stroke="#F59E0B" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Weather Risk</p>
            <div className="flex items-center gap-3">
              <CloudRain className="w-5 h-5 text-[#F59E0B]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">78</p>
                <p className="text-[12px] text-[#F59E0B] font-medium">Assets in flood zones</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Avg Risk Score</p>
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#EF4444]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">42.6</p>
                <p className="text-[12px] text-[#EF4444] font-medium">+3.2 from last week</p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Active Data Sources</p>
            <div className="flex items-center gap-3">
              <Droplets className="w-5 h-5 text-[#14B8A6]" />
              <div>
                <p className="text-[28px] font-bold text-[#111111] leading-none">6</p>
                <p className="text-[12px] text-[#6B6B6B] font-medium">Satellite, Drone, IoT, Weather, CCTV, Public</p>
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
            <p className="text-[13px] text-[#9CA3AF]">10,247 infrastructure assets across all districts</p>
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
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Asset ID</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Type</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Status</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Health Score</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Failure Prob.</th>
                <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-3 pr-4">Age</th>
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
                        <div className={`h-full rounded-full ${getHealthColor(asset.health)}`} style={{ width: `${asset.health}%` }} />
                      </div>
                      <span className="text-[12px] font-medium text-[#111111] w-8">{asset.health}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${getFailureColor(asset.failureProb)}`} style={{ width: `${asset.failureProb}%` }} />
                      </div>
                      <span className="text-[12px] font-medium text-[#111111] w-8">{asset.failureProb}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-[12px] font-medium text-[#111111]">{asset.age}</span>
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
