import React from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  X, 
  Clock, 
  Server, 
  Package,
  Shield,
  AlertCircle,
  Info
} from 'lucide-react';

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  resource: string;
  timestamp: string;
  status: 'open' | 'investigating' | 'resolved';
}

const recentFindings: Finding[] = [
  {
    id: '1',
    title: 'Privileged Container Detected',
    description: 'Container running with privileged access to host system',
    severity: 'critical',
    resource: 'pod/nginx-deployment-12345',
    timestamp: '2 minutes ago',
    status: 'open'
  },
  {
    id: '2',
    title: 'Exposed Kubernetes Dashboard',
    description: 'Kubernetes dashboard accessible without authentication',
    severity: 'high',
    resource: 'service/kubernetes-dashboard',
    timestamp: '15 minutes ago',
    status: 'investigating'
  },
  {
    id: '3',
    title: 'Weak RBAC Configuration',
    description: 'Service account has cluster-admin permissions',
    severity: 'medium',
    resource: 'serviceaccount/default',
    timestamp: '1 hour ago',
    status: 'open'
  },
  {
    id: '4',
    title: 'Unencrypted Secrets',
    description: 'Secrets stored without encryption at rest',
    severity: 'medium',
    resource: 'secret/api-keys',
    timestamp: '2 hours ago',
    status: 'resolved'
  },
  {
    id: '5',
    title: 'Open Network Port',
    description: 'Container exposing port 8080 to external network',
    severity: 'low',
    resource: 'pod/backend-service-67890',
    timestamp: '3 hours ago',
    status: 'open'
  }
];

const getSeverityColor = (severity: Finding['severity']) => {
  switch (severity) {
    case 'critical': return 'bg-red-500 text-red-400 border-red-500/30';
    case 'high': return 'bg-orange-500 text-orange-400 border-orange-500/30';
    case 'medium': return 'bg-yellow-500 text-yellow-400 border-yellow-500/30';
    case 'low': return 'bg-blue-500 text-blue-400 border-blue-500/30';
  }
};

const getStatusIcon = (status: Finding['status']) => {
  switch (status) {
    case 'open': return <AlertCircle className="w-4 h-4" />;
    case 'investigating': return <Clock className="w-4 h-4" />;
    case 'resolved': return <Shield className="w-4 h-4" />;
  }
};

const getStatusColor = (status: Finding['status']) => {
  switch (status) {
    case 'open': return 'text-red-400';
    case 'investigating': return 'text-yellow-400';
    case 'resolved': return 'text-green-400';
  }
};

export const RecentFindings: React.FC = () => {
  const severityCounts = recentFindings.reduce((acc, finding) => {
    acc[finding.severity] = (acc[finding.severity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Recent Findings</h3>
            <p className="text-sm text-gray-400">Latest security discoveries</p>
          </div>
        </div>
        
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
          View All
        </button>
      </div>

      {/* Severity Summary */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {(['critical', 'high', 'medium', 'low'] as const).map((severity) => (
          <div key={severity} className="text-center">
            <div className={`text-lg font-bold capitalize ${getSeverityColor(severity).split(' ')[1]}`}>
              {severityCounts[severity] || 0}
            </div>
            <div className="text-xs text-gray-500 capitalize">{severity}</div>
          </div>
        ))}
      </div>

      {/* Findings List */}
      <div className="space-y-3">
        {recentFindings.map((finding, index) => (
          <motion.div
            key={finding.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-gray-900/50 rounded-xl p-4 border border-gray-800 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getSeverityColor(finding.severity)}`}>
                    {finding.severity.toUpperCase()}
                  </span>
                  <div className={`flex items-center gap-1 ${getStatusColor(finding.status)}`}>
                    {getStatusIcon(finding.status)}
                    <span className="text-xs capitalize">{finding.status}</span>
                  </div>
                </div>
                
                <h4 className="text-sm font-medium text-white mb-1">{finding.title}</h4>
                <p className="text-xs text-gray-400 mb-2">{finding.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Package className="w-3 h-3" />
                    <span>{finding.resource}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{finding.timestamp}</span>
                  </div>
                </div>
              </div>
              
              <button className="ml-4 p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            <span className="font-medium text-white">{recentFindings.length}</span> total findings
          </div>
          <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
            Export Report
          </button>
        </div>
      </div>
    </motion.div>
  );
};
