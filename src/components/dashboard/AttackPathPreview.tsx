import React from 'react';
import { motion } from 'framer-motion';
import { 
  Route, 
  Shield, 
  AlertTriangle, 
  Server, 
  Package,
  Lock,
  Unlock,
  ArrowRight,
  Activity,
  Zap
} from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'pod' | 'service' | 'node' | 'external';
  risk: 'low' | 'medium' | 'high' | 'critical';
  position: { x: number; y: number };
  compromised?: boolean;
}

interface Edge {
  id: string;
  source: string;
  target: string;
  type: 'network' | 'privilege' | 'data';
  risk: 'low' | 'medium' | 'high' | 'critical';
}

const nodes: Node[] = [
  { id: '1', label: 'External Attacker', type: 'external', risk: 'critical', position: { x: 50, y: 50 }, compromised: true },
  { id: '2', label: 'web-app-pod', type: 'pod', risk: 'high', position: { x: 150, y: 50 }, compromised: true },
  { id: '3', label: 'api-service', type: 'service', risk: 'medium', position: { x: 250, y: 50 } },
  { id: '4', label: 'database-pod', type: 'pod', risk: 'high', position: { x: 350, y: 50 }, compromised: true },
  { id: '5', label: 'worker-node-1', type: 'node', risk: 'critical', position: { x: 450, y: 50 }, compromised: true },
  { id: '6', label: 'auth-service', type: 'service', risk: 'low', position: { x: 150, y: 150 } },
  { id: '7', label: 'cache-pod', type: 'pod', risk: 'medium', position: { x: 250, y: 150 } },
  { id: '8', label: 'control-plane', type: 'node', risk: 'critical', position: { x: 350, y: 150 } }
];

const edges: Edge[] = [
  { id: 'e1', source: '1', target: '2', type: 'network', risk: 'high' },
  { id: 'e2', source: '2', target: '3', type: 'network', risk: 'medium' },
  { id: 'e3', source: '3', target: '4', type: 'privilege', risk: 'high' },
  { id: 'e4', source: '4', target: '5', type: 'privilege', risk: 'critical' },
  { id: 'e5', source: '2', target: '6', type: 'network', risk: 'low' },
  { id: 'e6', source: '3', target: '7', type: 'data', risk: 'medium' },
  { id: 'e7', source: '5', target: '8', type: 'privilege', risk: 'critical' }
];

const getNodeIcon = (type: Node['type']) => {
  switch (type) {
    case 'pod': return <Package className="w-4 h-4" />;
    case 'service': return <Activity className="w-4 h-4" />;
    case 'node': return <Server className="w-4 h-4" />;
    case 'external': return <AlertTriangle className="w-4 h-4" />;
  }
};

const getNodeColor = (risk: Node['risk'], compromised?: boolean) => {
  if (compromised) {
    switch (risk) {
      case 'critical': return 'bg-red-500 border-red-400 shadow-red-500/50';
      case 'high': return 'bg-orange-500 border-orange-400 shadow-orange-500/50';
      case 'medium': return 'bg-yellow-500 border-yellow-400 shadow-yellow-500/50';
      case 'low': return 'bg-blue-500 border-blue-400 shadow-blue-500/50';
    }
  }
  switch (risk) {
    case 'critical': return 'bg-gray-800 border-red-500/50';
    case 'high': return 'bg-gray-800 border-orange-500/50';
    case 'medium': return 'bg-gray-800 border-yellow-500/50';
    case 'low': return 'bg-gray-800 border-blue-500/50';
  }
};

const getEdgeColor = (risk: Edge['risk']) => {
  switch (risk) {
    case 'critical': return '#ef4444';
    case 'high': return '#f97316';
    case 'medium': return '#eab308';
    case 'low': return '#3b82f6';
  }
};

export const AttackPathPreview: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-black/40 backdrop-blur-xl rounded-2xl border border-gray-800 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
            <Route className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Attack Path Preview</h3>
            <p className="text-sm text-gray-400">Potential threat vectors</p>
          </div>
        </div>
        
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
          Full Analysis
        </button>
      </div>

      {/* Network Visualization */}
      <div className="relative h-64 bg-gray-900/30 rounded-xl border border-gray-800 overflow-hidden mb-4">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* SVG for edges */}
        <svg className="absolute inset-0 w-full h-full">
          {edges.map((edge) => {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;
            
            return (
              <motion.line
                key={edge.id}
                x1={sourceNode.position.x}
                y1={sourceNode.position.y}
                x2={targetNode.position.x}
                y2={targetNode.position.y}
                stroke={getEdgeColor(edge.risk)}
                strokeWidth={edge.risk === 'critical' ? 2 : 1}
                strokeDasharray={edge.type === 'privilege' ? '4' : '0'}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                opacity={edge.risk === 'critical' ? 0.8 : 0.5}
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`absolute w-12 h-12 rounded-lg border-2 flex items-center justify-center ${getNodeColor(node.risk, node.compromised)} ${node.compromised ? 'shadow-lg' : ''}`}
            style={{ left: node.position.x - 24, top: node.position.y - 24 }}
          >
            <div className="text-white">
              {getNodeIcon(node.type)}
            </div>
            
            {/* Compromised indicator */}
            {node.compromised && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            )}
            
            {/* Node label */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap">
              {node.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Attack Path Summary */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-4 h-4 text-red-400" />
            <span className="text-xs text-gray-400">Critical Path</span>
          </div>
          <p className="text-sm text-white font-medium">
            External → Web App → Database → Node
          </p>
        </div>
        
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-xs text-gray-400">Risk Score</span>
          </div>
          <p className="text-sm text-orange-400 font-bold">9.2/10</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span>Critical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded" />
          <span>High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded" />
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span>Low</span>
        </div>
      </div>
    </motion.div>
  );
};
