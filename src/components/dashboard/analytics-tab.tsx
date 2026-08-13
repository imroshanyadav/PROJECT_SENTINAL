'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Globe,
  Target,
  DollarSign,
  Camera,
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

// Platform KPIs
const perfKpis = [
  { label: 'Prediction Accuracy', value: '89%', change: '+3.2%', trend: 'up' as const, icon: Target, color: '#14B8A6' },
  { label: 'Defects Detected (30d)', value: '1,847', change: '+312', trend: 'up' as const, icon: Camera, color: '#111111' },
  { label: 'Cost Savings', value: '$4.2M', change: '+$1.1M', trend: 'up' as const, icon: DollarSign, color: '#22C55E' },
  { label: 'Assets Covered', value: '10,247', change: '+318', trend: 'up' as const, icon: Eye, color: '#F59E0B' },
];

// Prediction accuracy trend (30 days)
const accuracyTrend = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  crack: 85 + Math.random() * 10,
  pothole: 78 + Math.random() * 12,
  corrosion: 72 + Math.random() * 15,
}));

// Scans by region
const scansByRegion = [
  { region: 'District 1', scans: 4520, defects: 89, accuracy: 92 },
  { region: 'District 3', scans: 3210, defects: 127, accuracy: 88 },
  { region: 'District 5', scans: 2870, defects: 203, accuracy: 85 },
  { region: 'District 9', scans: 1840, defects: 45, accuracy: 91 },
  { region: 'District 12', scans: 1230, defects: 78, accuracy: 82 },
];

// Daily scan volume over 24h
const scanVolume = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  images: Math.round(200 + Math.sin((i - 6) * 0.3) * 300 + Math.random() * 100),
  defects: Math.round(5 + Math.random() * 15),
}));

// Top data sources
const topSources = [
  { path: 'Drone RGB Imaging', coverage: '45.2K km²', avgAccuracy: '89%', defectRate: '4.1%', trend: 'up' as const },
  { path: 'IoT Vibration Sensors', coverage: '2,340 assets', avgAccuracy: '92%', defectRate: '2.3%', trend: 'up' as const },
  { path: 'Satellite SAR', coverage: '18,700 km²', avgAccuracy: '78%', defectRate: '1.8%', trend: 'up' as const },
  { path: 'Weather APIs', coverage: 'All regions', avgAccuracy: '95%', defectRate: '0.5%', trend: 'up' as const },
  { path: 'Public Complaints', coverage: '312 reports', avgAccuracy: '84%', defectRate: '12.3%', trend: 'down' as const },
];

// AI Model performance
const aiModels = [
  { name: 'Crack Detection (U-Net)', accuracy: 94, throughput: 820, color: '#22C55E' },
  { name: 'Pothole YOLO', accuracy: 89, throughput: 1200, color: '#111111' },
  { name: 'Corrosion Multi-Spec', accuracy: 82, throughput: 340, color: '#14B8A6' },
  { name: 'Anomaly Autoencoder', accuracy: 91, throughput: 5600, color: '#F59E0B' },
  { name: 'Failure XGBoost', accuracy: 87, throughput: 9800, color: '#EF4444' },
];

export function AnalyticsTab() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Platform KPIs */}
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

      {/* Prediction Accuracy + Scan Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Model Accuracy Trends</h3>
              <p className="text-[13px] text-[#9CA3AF]">Detection accuracy by model type (30 days)</p>
            </div>
            <div className="flex items-center gap-3">
              {[{ label: 'Crack', color: '#14B8A6' }, { label: 'Pothole', color: '#F59E0B' }, { label: 'Corrosion', color: '#EF4444' }].map((p) => (
                <div key={p.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-[11px] font-medium text-[#6B6B6B]">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={accuracyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} interval={4} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[60, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="crack" name="Crack" stroke="#14B8A6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="pothole" name="Pothole" stroke="#F59E0B" strokeWidth={2} dot={false} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="corrosion" name="Corrosion" stroke="#EF4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#111111]">Scan Volume (24h)</h3>
              <p className="text-[13px] text-[#9CA3AF]">Images processed and defects found</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={scanVolume}>
              <defs>
                <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111111" stopOpacity={0.06} />
                  <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} interval={3} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E5E5', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="images" name="Images" stroke="#111111" strokeWidth={2} fill="url(#scanGrad)" />
              <Bar dataKey="defects" name="Defects" fill="#EF4444" barSize={8} radius={[3, 3, 0, 0]} />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Regional Coverage + Data Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-[#111111]">Regional Coverage</h3>
            <p className="text-[13px] text-[#9CA3AF]">Scan distribution and defect density by district</p>
          </div>
          <div className="space-y-4">
            {scansByRegion.map((region) => (
              <div key={region.region}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    <span className="text-[13px] font-medium text-[#111111]">{region.region}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px]">
                    <span className="text-[#6B6B6B]">{(region.scans / 1000).toFixed(1)}K scans</span>
                    <span className="text-[#6B6B6B]">{region.defects} defects</span>
                    <span className={`font-semibold ${region.accuracy >= 90 ? 'text-[#22C55E]' : region.accuracy >= 85 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}`}>
                      {region.accuracy}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(region.scans / 4520) * 100}%` }}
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
            <h3 className="text-[16px] font-semibold text-[#111111]">Data Source Performance</h3>
            <p className="text-[13px] text-[#9CA3AF]">Active monitoring sources and their contribution</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E5E5E5]">
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Source</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Coverage</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5 pr-3">Accuracy</th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] pb-2.5">Defect Rate</th>
                </tr>
              </thead>
              <tbody>
                {topSources.map((ep) => (
                  <tr key={ep.path} className="border-b border-[#F5F5F0] last:border-0">
                    <td className="py-2.5 pr-3">
                      <span className="text-[12px] text-[#111111]">{ep.path}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-right">
                      <span className="text-[12px] font-semibold text-[#111111]">{ep.coverage}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-right">
                      <span className={`text-[12px] font-semibold ${parseFloat(ep.avgAccuracy) >= 90 ? 'text-[#22C55E]' : 'text-[#F59E0B]'}`}>{ep.avgAccuracy}</span>
                    </td>
                    <td className="py-2.5 text-right">
                      <span className={`text-[12px] font-semibold ${parseFloat(ep.defectRate) > 5 ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>
                        {ep.defectRate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* AI Model Performance */}
      <motion.div variants={itemVariants} className="bg-white border border-[#E5E5E5] rounded-2xl p-5">
        <div className="mb-4">
          <h3 className="text-[16px] font-semibold text-[#111111]">AI/ML Model Performance</h3>
          <p className="text-[13px] text-[#9CA3AF]">Individual model accuracy and processing throughput</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {aiModels.map((model) => (
            <div key={model.name} className="border border-[#F5F5F0] rounded-xl p-4 hover:bg-[#FAFAF8] transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: model.color }} />
                <span className="text-[13px] font-semibold text-[#111111]">{model.name}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#9CA3AF]">Accuracy</span>
                  <span className="font-semibold text-[#111111]">{model.accuracy}%</span>
                </div>
                <div className="h-1.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${model.accuracy}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#9CA3AF]">Throughput</span>
                  <span className="font-semibold text-[#22C55E]">{model.throughput.toLocaleString()}/hr</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}