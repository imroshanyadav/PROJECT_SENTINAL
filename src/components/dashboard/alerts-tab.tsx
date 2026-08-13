'use client';

import { motion } from 'framer-motion';
import {
  Search,
  Clock,
  XCircle,
  AlertTriangle,
  Info,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

import { useState } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

type Severity = 'critical' | 'warning' | 'info';
type Status = 'open' | 'acknowledged' | 'resolved';

interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: Status;
  source: string;
  time: string;
  category: string;
}

const alerts: AlertItem[] = [
  {
    id: 'ALT-001',
    title: 'Database connection pool exhausted',
    description: 'Primary database connection pool has reached maximum capacity. Immediate action required to prevent service degradation.',
    severity: 'critical',
    status: 'open',
    source: 'db-primary-01',
    time: '3 min ago',
    category: 'Database',
  },
  {
    id: 'ALT-002',
    title: 'SSL certificate verification failed',
    description: 'SSL certificate for api-gateway-02 failed verification. Potential man-in-the-middle risk.',
    severity: 'critical',
    status: 'acknowledged',
    source: 'api-gateway-02',
    time: '12 min ago',
    category: 'Security',
  },
  {
    id: 'ALT-003',
    title: 'Disk usage exceeds 85% threshold',
    description: 'Storage node 05 has reached 89% disk utilization. Consider cleanup or expansion.',
    severity: 'warning',
    status: 'open',
    source: 'storage-node-05',
    time: '18 min ago',
    category: 'Storage',
  },
  {
    id: 'ALT-004',
    title: 'Memory pressure detected on app cluster',
    description: 'Application server 03 is experiencing memory pressure with OOM risk in the next 2 hours.',
    severity: 'warning',
    status: 'open',
    source: 'app-server-03',
    time: '25 min ago',
    category: 'Compute',
  },
  {
    id: 'ALT-005',
    title: 'Scheduled maintenance window starting',
    description: 'Planned maintenance for EU-West region networking equipment. Expected 15 min downtime.',
    severity: 'info',
    status: 'open',
    source: 'system',
    time: '1 hr ago',
    category: 'Maintenance',
  },
  {
    id: 'ALT-006',
    title: 'Unusual outbound traffic pattern',
    description: 'AI detected anomalous outbound traffic from server bastion-01 to unknown IP ranges.',
    severity: 'critical',
    status: 'open',
    source: 'bastion-01',
    time: '1.5 hr ago',
    category: 'Security',
  },
  {
    id: 'ALT-007',
    title: 'Kubernetes pod restart loop',
    description: 'Payment service pod is in a crash loop backoff state. Last 5 restart attempts failed.',
    severity: 'warning',
    status: 'acknowledged',
    source: 'k8s-cluster-01',
    time: '2 hr ago',
    category: 'Compute',
  },
  {
    id: 'ALT-008',
    title: 'DNS resolution latency spike',
    description: 'Internal DNS resolution time increased from 2ms to 45ms average.',
    severity: 'info',
    status: 'resolved',
    source: 'dns-resolver-01',
    time: '3 hr ago',
    category: 'Network',
  },
  {
    id: 'ALT-009',
    title: 'Load balancer health check failures',
    description: '3 out of 8 backend servers failing health checks on the primary load balancer.',
    severity: 'warning',
    status: 'resolved',
    source: 'lb-haproxy-01',
    time: '4 hr ago',
    category: 'Network',
  },
  {
    id: 'ALT-010',
    title: 'Firewall rule conflict detected',
    description: 'AI detected conflicting firewall rules that may block legitimate traffic on port 443.',
    severity: 'warning',
    status: 'open',
    source: 'fw-palo-01',
    time: '5 hr ago',
    category: 'Security',
  },
];

const severityConfig = {
  critical: {
    icon: XCircle,
    bg: 'bg-[#FEF2F2]',
    text: 'text-[#EF4444]',
    border: 'border-l-[#EF4444]',
    badge: 'bg-[#EF4444] text-white',
    label: 'Critical',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-[#FFFBEB]',
    text: 'text-[#F59E0B]',
    border: 'border-l-[#F59E0B]',
    badge: 'bg-[#F59E0B] text-white',
    label: 'Warning',
  },
  info: {
    icon: Info,
    bg: 'bg-[#F0FDFA]',
    text: 'text-[#14B8A6]',
    border: 'border-l-[#14B8A6]',
    badge: 'bg-[#14B8A6] text-white',
    label: 'Info',
  },
};

const statusConfig = {
  open: { label: 'Open', class: 'bg-[#FEF2F2] text-[#EF4444]' },
  acknowledged: { label: 'Acknowledged', class: 'bg-[#FFFBEB] text-[#F59E0B]' },
  resolved: { label: 'Resolved', class: 'bg-[#F0FDF4] text-[#22C55E]' },
};

export function AlertsTab() {
  const [filter, setFilter] = useState<'all' | Severity>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | Status>('all');

  const filtered = alerts.filter((a) => {
    if (filter !== 'all' && a.severity !== filter) return false;
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    return true;
  });

  const counts = {
    critical: alerts.filter((a) => a.severity === 'critical' && a.status !== 'resolved').length,
    warning: alerts.filter((a) => a.severity === 'warning' && a.status !== 'resolved').length,
    info: alerts.filter((a) => a.severity === 'info' && a.status !== 'resolved').length,
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(['critical', 'warning', 'info'] as Severity[]).map((sev) => {
          const config = severityConfig[sev];
          const Icon = config.icon;
          return (
            <motion.div
              key={sev}
              variants={itemVariants}
              className="bg-white border border-[#E5E5E5] rounded-2xl p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setFilter(filter === sev ? 'all' : sev)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-10 h-10 ${config.bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${config.text}`} />
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${config.badge}`}>
                  {counts[sev]}
                </span>
              </div>
              <p className="text-[20px] font-bold text-[#111111]">{config.label} Alerts</p>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">
                {filter === sev ? 'Click to clear filter' : 'Click to filter'}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Filter Bar */}
      <motion.div
        variants={itemVariants}
        className="bg-white border border-[#E5E5E5] rounded-2xl p-4 flex flex-wrap items-center gap-3"
      >
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search alerts..."
            className="w-full h-9 pl-10 pr-4 bg-[#F5F5F0] rounded-lg text-[13px] text-[#111111] placeholder:text-[#9CA3AF] border border-transparent focus:border-[#E5E5E5] focus:bg-white focus:outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">Status:</span>
          {(['all', 'open', 'acknowledged', 'resolved'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                statusFilter === s
                  ? 'bg-black text-white'
                  : 'bg-[#F5F5F0] text-[#6B6B6B] hover:bg-[#E5E5E5]'
              }`}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.map((alert, index) => {
          const sevConfig = severityConfig[alert.severity];
          const statConfig = statusConfig[alert.status];
          const SevIcon = sevConfig.icon;
          return (
            <motion.div
              key={alert.id}
              variants={itemVariants}
              className={`bg-white border border-[#E5E5E5] rounded-2xl p-5 border-l-4 ${sevConfig.border} hover:shadow-md transition-all duration-200 cursor-pointer group`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-9 h-9 ${sevConfig.bg} rounded-xl flex items-center justify-center mt-0.5 shrink-0`}>
                  <SevIcon className={`w-4 h-4 ${sevConfig.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[10px] font-mono text-[#9CA3AF]">{alert.id}</span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${statConfig.class}`}>
                      {statConfig.label}
                    </span>
                    <span className="text-[11px] font-medium text-[#9CA3AF] bg-[#F5F5F0] px-2 py-0.5 rounded-full">
                      {alert.category}
                    </span>
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#111111] mb-1">
                    {alert.title}
                  </h4>
                  <p className="text-[13px] text-[#6B6B6B] leading-relaxed">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2.5">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF]">
                      <span className="font-mono">{alert.source}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF]">
                      <Clock className="w-3 h-3" />
                      {alert.time}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {alert.status === 'open' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-[11px] rounded-lg border-[#E5E5E5] gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => { e.stopPropagation(); }}
                    >
                      <Eye className="w-3 h-3" />
                      Acknowledge
                    </Button>
                  )}
                  <ChevronRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#111111] transition-colors" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
