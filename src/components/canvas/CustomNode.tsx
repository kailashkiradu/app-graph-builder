import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { CustomNodeData, ResourceTab, NodeStatus } from '../../types/graph';
import { Database, Server, Settings, Cpu, HardDrive, ShieldAlert, Globe, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';
import { useGraph } from '../../hooks/useGraph';

interface CustomNodeProps {
  id: string;
  data: CustomNodeData;
  selected?: boolean;
}

export const CustomNode: React.FC<CustomNodeProps> = ({ id, data, selected }) => {
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);
  const { updateNode } = useGraph();

  // Handle active resource tab selection inside the node
  const handleTabChange = (tab: ResourceTab, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid selecting the node on tab click
    updateNode({
      nodeId: id,
      data: { activeResourceTab: tab },
    });
  };

  // Sync resource slider changes back to data
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const tab = data.activeResourceTab || 'CPU';

    if (tab === 'CPU') {
      updateNode({ nodeId: id, data: { cpu: Math.round(val) } });
    } else if (tab === 'Memory') {
      // Memory scale 0 - 16GB
      updateNode({ nodeId: id, data: { memory: parseFloat(val.toFixed(2)) } });
    } else if (tab === 'Disk') {
      // Disk scale 0 - 500GB
      updateNode({ nodeId: id, data: { disk: parseFloat(val.toFixed(2)) } });
    }
  };

  // Sync numerical text input back to data
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const tab = data.activeResourceTab || 'CPU';

    if (tab === 'CPU') {
      // CPU input is percentage divided by 100 for display, e.g. 0.02
      // Let's multiply by 100 to get back the stored integer percentage
      const percent = Math.min(100, Math.max(0, Math.round(val * 100)));
      updateNode({ nodeId: id, data: { cpu: percent } });
    } else if (tab === 'Memory') {
      updateNode({ nodeId: id, data: { memory: Math.min(64, Math.max(0, val)) } });
    } else if (tab === 'Disk') {
      updateNode({ nodeId: id, data: { disk: Math.min(2000, Math.max(0, val)) } });
    }
  };

  // Render provider logo
  const renderProvider = () => {
    if (data.provider === 'aws') {
      return (
        <span className="text-[10px] font-bold text-orange-500 tracking-wider">
          aws
        </span>
      );
    }
    if (data.provider === 'gcp') {
      return (
        <span className="text-[10px] font-bold text-blue-400 tracking-wider">
          gcp
        </span>
      );
    }
    return (
      <span className="text-[10px] font-bold text-sky-500 tracking-wider">
        azure
      </span>
    );
  };

  // Get active value and slider config
  const getResourceConfig = () => {
    const tab = data.activeResourceTab || 'CPU';
    switch (tab) {
      case 'Memory':
        return {
          value: data.memory || 0,
          sliderValue: data.memory || 0,
          min: 0,
          max: 16,
          step: 0.1,
          displayValue: `${(data.memory || 0).toFixed(2)} GB`,
          inputText: (data.memory || 0).toString(),
        };
      case 'Disk':
        return {
          value: data.disk || 0,
          sliderValue: data.disk || 0,
          min: 0,
          max: 500,
          step: 1,
          displayValue: `${(data.disk || 0).toFixed(2)} GB`,
          inputText: (data.disk || 0).toString(),
        };
      case 'Region':
        return {
          value: data.region || 'us-east-1',
          sliderValue: 1,
          min: 1,
          max: 1,
          step: 1,
          displayValue: data.region,
          inputText: '1', // Static region indicator
        };
      case 'CPU':
      default: {
        // CPU stores 0-100, but in screenshot it displays as unit ratio (e.g. 0.02)
        const cpuDecimal = (data.cpu || 0) / 100;
        return {
          value: data.cpu || 0,
          sliderValue: data.cpu || 0,
          min: 0,
          max: 100,
          step: 1,
          displayValue: cpuDecimal.toFixed(2),
          inputText: cpuDecimal.toFixed(2),
        };
      }
    }
  };

  const resConfig = getResourceConfig();

  // Status Badge styling helper
  const getStatusBadge = (status: NodeStatus) => {
    switch (status) {
      case 'Success':
      case 'Healthy':
        return (
          <div className="flex items-center gap-1 bg-green-950/45 border border-green-800/80 px-2 py-0.5 rounded text-[10px] text-green-400 font-medium">
            <CheckCircle2 className="w-3 h-3 text-green-400" />
            <span>Success</span>
          </div>
        );
      case 'Degraded':
        return (
          <div className="flex items-center gap-1 bg-yellow-950/45 border border-yellow-800/80 px-2 py-0.5 rounded text-[10px] text-yellow-400 font-medium">
            <AlertTriangle className="w-3 h-3 text-yellow-400" />
            <span>Degraded</span>
          </div>
        );
      case 'Error':
      case 'Down':
      default:
        return (
          <div className="flex items-center gap-1 bg-red-950/45 border border-red-800/80 px-2 py-0.5 rounded text-[10px] text-red-400 font-medium">
            <XCircle className="w-3 h-3 text-red-400" />
            <span>Error</span>
          </div>
        );
    }
  };

  // Node type styling helpers
  const isDb = id.toLowerCase().includes('postgres') || id.toLowerCase().includes('redis') || id.toLowerCase().includes('mongo') || id.toLowerCase().includes('db') || id.toLowerCase().includes('sql') || id.toLowerCase().includes('cache');
  const Icon = isDb ? Database : Server;

  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      className={cn(
        "relative flex flex-col w-[300px] bg-zinc-950/95 border text-zinc-100 rounded-xl shadow-2xl p-4 transition-all duration-300 hover:shadow-cyan-950/20 hover:border-zinc-700 cursor-pointer select-none",
        selected ? "border-cyan-500 shadow-cyan-950/40" : "border-zinc-800"
      )}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-zinc-800 border border-zinc-600 rounded-full hover:bg-cyan-500 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-zinc-800 border border-zinc-600 rounded-full hover:bg-cyan-500 transition-colors"
      />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
        <div className="flex items-center gap-2">
          <div className={cn(
            "p-1.5 rounded-lg",
            isDb ? "bg-cyan-950/50 text-cyan-400 border border-cyan-800/40" : "bg-purple-950/50 text-purple-400 border border-purple-800/40"
          )}>
            <Icon className="w-4 h-4" />
          </div>
          <span className="font-semibold text-sm tracking-wide">{data.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">
            {data.cost}
          </span>
          <button className="text-zinc-500 hover:text-zinc-300 transition-colors nodrag">
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between gap-1 mt-3 bg-zinc-900/40 border border-zinc-900/90 p-0.5 rounded-lg nodrag">
        {(['CPU', 'Memory', 'Disk', 'Region'] as ResourceTab[]).map((tab) => {
          const isActive = (data.activeResourceTab || 'CPU') === tab;
          const TabIcon = tab === 'CPU' ? Cpu : tab === 'Memory' ? ShieldAlert : tab === 'Disk' ? HardDrive : Globe;
          return (
            <button
              key={tab}
              onClick={(e) => handleTabChange(tab, e)}
              className={cn(
                "flex items-center justify-center gap-1 flex-1 py-1 rounded-md text-[10px] font-medium transition-all duration-200",
                isActive 
                  ? "bg-zinc-800 text-zinc-100 shadow-sm border border-zinc-700/50" 
                  : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              <TabIcon className="w-3 h-3" />
              <span>{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Metrics Section */}
      <div className="flex flex-col gap-2 mt-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>{data.activeResourceTab || 'CPU'}</span>
          <span>{resConfig.displayValue}</span>
        </div>

        {/* Sync Slider / Input Row */}
        {data.activeResourceTab !== 'Region' ? (
          <div className="flex items-center gap-3 mt-1 nodrag">
            {/* Custom styled HTML range slider with gradient track */}
            <input
              type="range"
              min={resConfig.min}
              max={resConfig.max}
              step={resConfig.step}
              value={resConfig.sliderValue}
              onChange={handleSliderChange}
              className="flex-1 accent-cyan-500 h-1.5 bg-gradient-to-r from-blue-500 via-green-500 to-red-500 rounded-lg cursor-pointer appearance-none outline-none nodrag"
            />
            {/* Synced Text Box */}
            <input
              type="number"
              value={resConfig.inputText}
              onChange={handleInputChange}
              step={data.activeResourceTab === 'CPU' ? 0.01 : 0.1}
              className="w-14 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 focus:border-cyan-500 px-1.5 py-0.5 rounded text-[10px] font-mono text-center text-zinc-100 outline-none transition-colors"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-8 bg-zinc-900/30 border border-dashed border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-500 mt-1">
            Static Deploy Location
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5 pt-3 border-t border-zinc-900/80">
        {getStatusBadge(data.status)}
        <div className="flex items-center gap-1.5">
          {renderProvider()}
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
};
