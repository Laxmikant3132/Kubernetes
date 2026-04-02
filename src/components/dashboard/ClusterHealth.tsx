import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Activity, 
  Cpu, 
  HardDrive, 
  Wifi, 
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface ClusterMetric {
  label: string;
  value: string;
  percentage: number;
  status: 'healthy' | 'warning' | 'critical';
  icon: React.ReactNode;
}

const clusterMetrics: ClusterMetric[] = [
  {
    label: 'CPU Usage',
    value: '67%',
    percentage: 67,
    status: 'healthy',
    icon: <Cpu className="w-4 h-4" />
  },
  {
    label: 'Memory Usage',
    value: '82%',
    percentage: 82,
    status: 'warning',
    icon: <HardDrive className="w-4 h-4" />
  },
  {
    label: 'Network I/O',
    value: '45%',
    percentage: 45,
    status: 'healthy',
    icon: <Wifi className="w-4 h-4" />
  },
  {
    label: 'Disk Usage',
    value: '34%',
    percentage: 34,
    status: 'healthy',
    icon: <HardDrive className="w-4 h-4" />
  }
];

const getStatusColor = (status: ClusterMetric['status']) => {
  switch (status) {
    case 'healthy': return 'text-green-400';
    case 'warning': return 'text-yellow-400';
    case 'critical': return 'text-red-400';
  }
};

const getProgressColor = (status: ClusterMetric['status']) => {
  switch (status) {
    case 'healthy': return 'bg-green-500';
    case 'warning': return 'bg-yellow-500';
    case 'critical': return 'bg-red-500';
  }
};

export const ClusterHealth: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
            <Server className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Cluster Health</h3>
            <p className="text-sm text-gray-400">Real-time system metrics</p>
          </div>
        </div>
        
        <button className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 text-sm font-medium hover:bg-cyan-500/20 transition-colors">
          Run Full Scan
        </button>
      </div>

      {/* Cluster Overview */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-sm text-gray-400">Status</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-lg font-bold text-white">Healthy</span>
          </div>
        </div>
        
        <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">Last Scan</span>
          </div>
          <div className="text-lg font-bold text-white">2 min ago</div>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-4">
        {clusterMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded ${getStatusColor(metric.status)} bg-opacity-20`}>
                  {metric.icon}
                </div>
                <span className="text-sm text-gray-300">{metric.label}</span>
              </div>
              <span className={`text-sm font-bold ${getStatusColor(metric.status)}`}>
                {metric.value}
              </span>
            </div>
            
            <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metric.percentage}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className={`h-full ${getProgressColor(metric.status)} rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-gray-800">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-white">42</div>
            <div className="text-xs text-gray-500">Nodes</div>
          </div>
          <div>
            <div className="text-xl font-bold text-white">1,247</div>
            <div className="text-xs text-gray-500">Pods</div>
          </div>
          <div>
            <div className="text-xl font-bold text-white">99.9%</div>
            <div className="text-xs text-gray-500">Uptime</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
