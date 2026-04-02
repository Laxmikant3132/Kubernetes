import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Package, 
  Route, 
  AlertTriangle, 
  TrendingUp,
  Activity,
  Shield,
  Zap
} from 'lucide-react';

interface SummaryCard {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  trend: {
    value: string;
    isPositive: boolean;
  };
  color: string;
}

const summaryCards: SummaryCard[] = [
  {
    title: 'Total Nodes',
    value: '42',
    subtitle: 'Active clusters',
    icon: <Server className="w-6 h-6" />,
    trend: { value: '+12%', isPositive: true },
    color: 'from-cyan-400 to-blue-500'
  },
  {
    title: 'Total Pods',
    value: '1,247',
    subtitle: 'Running containers',
    icon: <Package className="w-6 h-6" />,
    trend: { value: '+8%', isPositive: true },
    color: 'from-green-400 to-emerald-500'
  },
  {
    title: 'Attack Paths Found',
    value: '23',
    subtitle: 'Critical vulnerabilities',
    icon: <Route className="w-6 h-6" />,
    trend: { value: '-15%', isPositive: true },
    color: 'from-orange-400 to-red-500'
  },
  {
    title: 'Security Issues',
    value: '67',
    subtitle: 'Total findings',
    icon: <AlertTriangle className="w-6 h-6" />,
    trend: { value: '+5%', isPositive: false },
    color: 'from-yellow-400 to-orange-500'
  },
  {
    title: 'Risk Score',
    value: '87%',
    subtitle: 'Overall security',
    icon: <Shield className="w-6 h-6" />,
    trend: { value: '+3%', isPositive: true },
    color: 'from-purple-400 to-pink-500'
  }
];

export const SummaryCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {summaryCards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
               style={{ backgroundImage: `linear-gradient(135deg, ${card.color.split(' ').join(', ')})` }} />
          
          <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 hover:border-cyan-500/30 transition-all duration-300">
            {/* Icon with glow effect */}
            <div className="mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}
                   style={{ boxShadow: `0 0 20px rgba(34, 211, 238, 0.3)` }}>
                {card.icon}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">{card.value}</div>
              <div className="text-sm text-gray-400">{card.subtitle}</div>
              <div className="text-xs font-medium text-gray-500">{card.title}</div>
            </div>

            {/* Trend indicator */}
            <div className="flex items-center gap-1 mt-4">
              <TrendingUp className={`w-4 h-4 ${card.trend.isPositive ? 'text-green-400' : 'text-red-400'}`} />
              <span className={`text-sm font-medium ${card.trend.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {card.trend.value}
              </span>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                 style={{ backgroundImage: `linear-gradient(135deg, ${card.color.split(' ').join(', ')})` }} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
