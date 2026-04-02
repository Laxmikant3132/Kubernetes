import React from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Shield, 
  Zap, 
  Eye, 
  ArrowRight,
  AlertCircle,
  X
} from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high';
  impact: string;
  affectedResources: number;
  category: string;
  actionRequired: boolean;
}

const highRiskAlerts: Alert[] = [
  {
    id: '1',
    title: 'Critical Privilege Escalation Vulnerability',
    description: 'Container escape vulnerability detected in multiple pods allowing potential host system access',
    severity: 'critical',
    impact: 'Could lead to full cluster compromise',
    affectedResources: 12,
    category: 'Container Security',
    actionRequired: true
  },
  {
    id: '2',
    title: 'Exposed API Server Endpoint',
    description: 'Kubernetes API server accessible from external network without proper authentication',
    severity: 'critical',
    impact: 'Unauthorized cluster management access',
    affectedResources: 1,
    category: 'Network Security',
    actionRequired: true
  },
  {
    id: '3',
    title: 'Malicious Container Detected',
    description: 'Container with suspicious network activity and unusual system calls identified',
    severity: 'high',
    impact: 'Potential data breach or lateral movement',
    affectedResources: 3,
    category: 'Threat Detection',
    actionRequired: true
  }
];

const getSeverityGradient = (severity: Alert['severity']) => {
  switch (severity) {
    case 'critical': return 'from-red-500 to-orange-600';
    case 'high': return 'from-orange-500 to-yellow-600';
  }
};

const getSeverityIcon = (severity: Alert['severity']) => {
  switch (severity) {
    case 'critical': return <AlertTriangle className="w-5 h-5" />;
    case 'high': return <AlertCircle className="w-5 h-5" />;
  }
};

export const HighRiskAlerts: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">High Risk Alerts</h3>
            <p className="text-sm text-gray-400">Critical security threats</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 text-sm font-medium">
            {highRiskAlerts.length} Active
          </span>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {highRiskAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="relative"
          >
            {/* Alert Card with Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${getSeverityGradient(alert.severity)} opacity-10 rounded-2xl blur-xl`} />
            
            <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-5 hover:border-red-500/30 transition-all duration-300">
              {/* Alert Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${getSeverityGradient(alert.severity)} flex items-center justify-center`}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium bg-${alert.severity === 'critical' ? 'red' : 'orange'}-500/10 border border-${alert.severity === 'critical' ? 'red' : 'orange'}-500/30 text-${alert.severity === 'critical' ? 'red' : 'orange'}-400`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">{alert.category}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{alert.title}</h4>
                  </div>
                </div>
                
                <button className="p-1 hover:bg-gray-800 rounded-lg transition-colors">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* Alert Description */}
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {alert.description}
              </p>

              {/* Impact & Resources */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs text-gray-400">Impact</span>
                  </div>
                  <p className="text-xs text-white font-medium">{alert.impact}</p>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-gray-400">Affected Resources</span>
                  </div>
                  <p className="text-xs text-white font-medium">{alert.affectedResources} resources</p>
                </div>
              </div>

              {/* Action Button */}
              {alert.actionRequired && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-red-400">
                    <AlertCircle className="w-3 h-3" />
                    <span>Action Required</span>
                  </div>
                  
                  <button className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${getSeverityGradient(alert.severity)} text-white text-sm font-medium hover:shadow-lg transition-all duration-300`}>
                    <Eye className="w-4 h-4" />
                    Investigate
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <button className="w-full text-center text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
          View All Alerts ({highRiskAlerts.length} total)
        </button>
      </div>
    </motion.div>
  );
};
