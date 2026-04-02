import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  Shield,
  AlertTriangle,
  Info
} from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
}

const recommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Implement Network Policies',
    description: 'Restrict pod-to-pod communication to minimize lateral movement',
    priority: 'critical',
    category: 'Network Security',
    effort: 'medium',
    impact: 'high',
    status: 'pending'
  },
  {
    id: '2',
    title: 'Enable Pod Security Policies',
    description: 'Prevent privileged containers and enforce security contexts',
    priority: 'high',
    category: 'Container Security',
    effort: 'low',
    impact: 'high',
    status: 'in-progress'
  },
  {
    id: '3',
    title: 'Rotate Service Account Tokens',
    description: 'Implement automatic token rotation for enhanced authentication',
    priority: 'medium',
    category: 'Authentication',
    effort: 'high',
    impact: 'medium',
    status: 'pending'
  },
  {
    id: '4',
    title: 'Encrypt Secrets at Rest',
    description: 'Enable Kubernetes secret encryption for sensitive data protection',
    priority: 'high',
    category: 'Data Security',
    effort: 'low',
    impact: 'high',
    status: 'completed'
  },
  {
    id: '5',
    title: 'Implement RBAC Best Practices',
    description: 'Review and restrict role-based access control permissions',
    priority: 'medium',
    category: 'Access Control',
    effort: 'medium',
    impact: 'medium',
    status: 'pending'
  }
];

const getPriorityColor = (priority: Recommendation['priority']) => {
  switch (priority) {
    case 'critical': return 'bg-red-500 text-red-400 border-red-500/30';
    case 'high': return 'bg-orange-500 text-orange-400 border-orange-500/30';
    case 'medium': return 'bg-yellow-500 text-yellow-400 border-yellow-500/30';
    case 'low': return 'bg-blue-500 text-blue-400 border-blue-500/30';
  }
};

const getEffortColor = (effort: Recommendation['effort']) => {
  switch (effort) {
    case 'low': return 'text-green-400';
    case 'medium': return 'text-yellow-400';
    case 'high': return 'text-red-400';
  }
};

const getImpactColor = (impact: Recommendation['impact']) => {
  switch (impact) {
    case 'low': return 'text-blue-400';
    case 'medium': return 'text-yellow-400';
    case 'high': return 'text-green-400';
  }
};

const getStatusIcon = (status: Recommendation['status']) => {
  switch (status) {
    case 'pending': return <Clock className="w-4 h-4" />;
    case 'in-progress': return <TrendingUp className="w-4 h-4" />;
    case 'completed': return <CheckCircle className="w-4 h-4" />;
  }
};

const getStatusColor = (status: Recommendation['status']) => {
  switch (status) {
    case 'pending': return 'text-gray-400';
    case 'in-progress': return 'text-yellow-400';
    case 'completed': return 'text-green-400';
  }
};

export const RecommendationPreview: React.FC = () => {
  const priorityCounts = recommendations.reduce((acc, rec) => {
    acc[rec.priority] = (acc[rec.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-green-500 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">AI Recommendations</h3>
            <p className="text-sm text-gray-400">Security improvement suggestions</p>
          </div>
        </div>
        
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
          View All
        </button>
      </div>

      {/* Priority Summary */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {(['critical', 'high', 'medium', 'low'] as const).map((priority) => (
          <div key={priority} className="text-center">
            <div className={`text-lg font-bold capitalize ${getPriorityColor(priority).split(' ')[1]}`}>
              {priorityCounts[priority] || 0}
            </div>
            <div className="text-xs text-gray-500 capitalize">{priority}</div>
          </div>
        ))}
      </div>

      {/* Recommendations List */}
      <div className="space-y-3">
        {recommendations.map((rec, index) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-gray-900/50 rounded-xl p-4 border border-gray-800 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(rec.priority)}`}>
                    {rec.priority.toUpperCase()}
                  </span>
                  <div className={`flex items-center gap-1 ${getStatusColor(rec.status)}`}>
                    {getStatusIcon(rec.status)}
                    <span className="text-xs capitalize">{rec.status.replace('-', ' ')}</span>
                  </div>
                </div>
                
                <h4 className="text-sm font-medium text-white mb-1">{rec.title}</h4>
                <p className="text-xs text-gray-400 mb-2">{rec.description}</p>
                
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-400">{rec.category}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span className={`${getEffortColor(rec.effort)}`}>
                      {rec.effort} effort
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    <span className={`${getImpactColor(rec.impact)}`}>
                      {rec.impact} impact
                    </span>
                  </div>
                </div>
              </div>
              
              <button className="ml-4 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 text-xs font-medium hover:bg-cyan-500/20 transition-colors">
                Apply Fix
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            <span className="font-medium text-white">{recommendations.filter(r => r.status === 'pending').length}</span> pending actions
          </div>
          <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
            Apply All Critical
          </button>
        </div>
      </div>
    </motion.div>
  );
};
