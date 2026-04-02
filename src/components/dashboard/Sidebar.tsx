import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Map, 
  Route, 
  AlertTriangle, 
  TrendingUp, 
  Lightbulb, 
  FileCode, 
  Settings, 
  Menu, 
  X,
  Shield
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: string | number;
}

const sidebarItems: SidebarItem[] = [
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    label: 'Dashboard',
    href: '/dashboard'
  },
  {
    icon: <Map className="w-5 h-5" />,
    label: 'Cluster Map',
    href: '/dashboard/cluster-map'
  },
  {
    icon: <Route className="w-5 h-5" />,
    label: 'Attack Paths',
    href: '/dashboard/attack-paths',
    badge: 3
  },
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    label: 'Misconfigurations',
    href: '/dashboard/misconfigurations',
    badge: 12
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    label: 'Risk Analysis',
    href: '/dashboard/risk-analysis'
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    label: 'Recommendations',
    href: '/dashboard/recommendations',
    badge: 8
  },
  {
    icon: <FileCode className="w-5 h-5" />,
    label: 'YAML Analyzer',
    href: '/dashboard/yaml-analyzer'
  },
  {
    icon: <Settings className="w-5 h-5" />,
    label: 'Settings',
    href: '/dashboard/settings'
  }
];

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        className={`
          fixed left-0 top-0 h-full bg-black/40 backdrop-blur-xl border-r border-gray-800 z-50
          transition-all duration-300
          ${isCollapsed ? 'w-20' : 'w-72'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              <Shield className="w-6 h-6 text-white" />
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                KubeShield
              </span>
            )}
          </div>
          
          {/* Desktop Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-800/50 transition-colors"
          >
            <Menu className="w-4 h-4 text-gray-400" />
          </button>

          {/* Mobile Close */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-800/50 transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={`
                relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive(item.href)
                  ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
                  : 'hover:bg-gray-800/50 text-gray-400 hover:text-white'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <div className="flex-shrink-0">
                {item.icon}
              </div>
              
              {!isCollapsed && (
                <>
                  <span className="font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                  {item.badge && ` (${item.badge})`}
                </div>
              )}
            </Link>
          ))}
        </nav>

        {/* Security Score */}
        {!isCollapsed && (
          <div className="absolute bottom-6 left-6 right-6">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
              <div className="text-sm text-gray-400 mb-2">Security Score</div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">87%</div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full" style={{ width: '87%' }} />
              </div>
              <div className="text-xs text-gray-500 mt-2">Good - Minor improvements needed</div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 w-10 h-10 bg-black/40 backdrop-blur-xl border border-gray-800 rounded-xl flex items-center justify-center"
      >
        <Menu className="w-5 h-5 text-gray-400" />
      </button>
    </>
  );
};
