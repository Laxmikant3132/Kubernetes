import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopNavbar } from '../components/dashboard/TopNavbar';
import { SummaryCards } from '../components/dashboard/SummaryCards';
import { ClusterHealth } from '../components/dashboard/ClusterHealth';
import { RecentFindings } from '../components/dashboard/RecentFindings';
import { HighRiskAlerts } from '../components/dashboard/HighRiskAlerts';
import { AttackPathPreview } from '../components/dashboard/AttackPathPreview';
import { RecommendationPreview } from '../components/dashboard/RecommendationPreview';

export const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-950 via-black to-purple-950" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(147,51,234,0.05)_0%,transparent_50%)]" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <Sidebar />
      
      <div className="lg:pl-72">
        <TopNavbar />
        
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">
              Security Dashboard
            </h1>
            <p className="text-gray-400">
              Real-time Kubernetes security intelligence and threat monitoring
            </p>
          </motion.div>

          {/* Summary Cards */}
          <div className="mb-8">
            <SummaryCards />
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <ClusterHealth />
              <RecentFindings />
            </div>

            {/* Middle Column */}
            <div className="space-y-6">
              <HighRiskAlerts />
              <AttackPathPreview />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <RecommendationPreview />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
