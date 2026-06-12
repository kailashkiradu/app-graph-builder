import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useGraph } from '../../hooks/useGraph';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Slider } from '../ui/slider';
import { Badge } from '../ui/badge';
import type { NodeStatus } from '../../types/graph';
import { Database, Server, Cpu, Info, Sparkles, Check, AlertCircle, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export const NodeInspector: React.FC = () => {
  const selectedNodeId = useAppStore((state) => state.selectedNodeId);
  const activeInspectorTab = useAppStore((state) => state.activeInspectorTab);
  const setActiveInspectorTab = useAppStore((state) => state.setActiveInspectorTab);

  const { data: graphData, updateNode } = useGraph();

  // Find the selected node
  const selectedNode = graphData?.nodes.find((node) => node.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6 text-zinc-500 bg-zinc-950/40 border border-zinc-900 rounded-2xl">
        <div className="p-3 bg-zinc-900/50 rounded-full border border-zinc-800/80 mb-3 text-zinc-400">
          <Info className="w-6 h-6" />
        </div>
        <h3 className="font-semibold text-zinc-300 mb-1">No Node Selected</h3>
        <p className="text-xs max-w-[200px]">
          Click on any service or database node in the canvas to inspect its configuration.
        </p>
      </div>
    );
  }

  const { data: nodeData } = selectedNode;
  const isDb = selectedNode.id.toLowerCase().includes('postgres') || selectedNode.id.toLowerCase().includes('redis') || selectedNode.id.toLowerCase().includes('mongo') || selectedNode.id.toLowerCase().includes('db') || selectedNode.id.toLowerCase().includes('sql') || selectedNode.id.toLowerCase().includes('cache');
  const Icon = isDb ? Database : Server;

  // Handle name update
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNode({
      nodeId: selectedNode.id,
      data: { label: e.target.value },
    });
  };

  // Handle description update
  const handleDescChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNode({
      nodeId: selectedNode.id,
      data: { description: e.target.value },
    });
  };

  // Handle status update
  const handleStatusChange = (status: NodeStatus) => {
    updateNode({
      nodeId: selectedNode.id,
      data: { status },
    });
  };

  // Synced CPU Controls: CPU is stored 0-100 but displayed as decimal ratio (e.g. 0.02)
  const cpuPercent = nodeData.cpu ?? 0;
  const cpuDecimalString = (cpuPercent / 100).toFixed(2);

  // Sync from slider (0-100)
  const handleSliderChange = (val: number[]) => {
    updateNode({
      nodeId: selectedNode.id,
      data: { cpu: val[0] },
    });
  };

  // Sync from numeric decimal text input (e.g. 0.45)
  const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    // convert ratio e.g. 0.05 to percent e.g. 5
    const percent = Math.min(100, Math.max(0, Math.round(val * 100)));
    updateNode({
      nodeId: selectedNode.id,
      data: { cpu: percent },
    });
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950/80 border border-zinc-900 rounded-2xl p-5 shadow-xl text-zinc-100">
      {/* Node Info Header */}
      <div className="flex items-start justify-between pb-4 border-b border-zinc-900">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-xl border",
            isDb ? "bg-cyan-950/40 text-cyan-400 border-cyan-900/50" : "bg-purple-950/40 text-purple-400 border-purple-900/50"
          )}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm leading-tight text-zinc-200">{nodeData.label}</h3>
            <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{selectedNode.id}</span>
          </div>
        </div>
        <Badge variant="outline" className="bg-zinc-900 border-zinc-800 text-zinc-400 text-[10px] py-0.5 px-2">
          {isDb ? 'Database' : 'Service'}
        </Badge>
      </div>

      {/* Status Pill Toggle Selector */}
      <div className="mt-4">
        <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider block mb-2">
          Node Health Status
        </label>
        <div className="flex gap-2 p-1 bg-zinc-900/40 border border-zinc-900 rounded-xl">
          {(['Healthy', 'Degraded', 'Down'] as NodeStatus[]).map((status) => {
            const isSelected = nodeData.status === status || (status === 'Healthy' && nodeData.status === 'Success') || (status === 'Down' && nodeData.status === 'Error');
            const StatusIcon = status === 'Healthy' ? Check : status === 'Degraded' ? AlertCircle : XCircle;
            
            return (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={cn(
                  "flex items-center justify-center gap-1.5 flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-250 border",
                  isSelected
                    ? status === 'Healthy'
                      ? "bg-green-950/30 text-green-400 border-green-800/40 shadow-sm"
                      : status === 'Degraded'
                      ? "bg-yellow-950/30 text-yellow-400 border-yellow-800/40 shadow-sm"
                      : "bg-red-950/30 text-red-400 border-red-800/40 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300 border-transparent bg-transparent"
                )}
              >
                <StatusIcon className="w-3.5 h-3.5" />
                <span>{status}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeInspectorTab}
        onValueChange={(val) => setActiveInspectorTab(val as 'config' | 'runtime')}
        className="flex-1 flex flex-col mt-5"
      >
        <TabsList className="grid grid-cols-2 bg-zinc-900 border border-zinc-900 p-1 rounded-xl">
          <TabsTrigger value="config" className="rounded-lg text-xs font-semibold py-1.5 data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-100 data-[state=active]:shadow-sm">
            Configuration
          </TabsTrigger>
          <TabsTrigger value="runtime" className="rounded-lg text-xs font-semibold py-1.5 data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-100 data-[state=active]:shadow-sm">
            Runtime Metrics
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 mt-4">
          {/* Config Tab Content */}
          <TabsContent value="config" className="flex flex-col gap-4 focus-visible:outline-none">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                Node Name
              </label>
              <Input
                type="text"
                value={nodeData.label}
                onChange={handleNameChange}
                className="bg-zinc-900 border-zinc-800 focus-visible:ring-cyan-500 text-sm py-2 px-3 text-zinc-100 rounded-lg"
                placeholder="Enter node label..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                Description
              </label>
              <Textarea
                value={nodeData.description || ''}
                onChange={handleDescChange}
                rows={4}
                className="bg-zinc-900 border-zinc-800 focus-visible:ring-cyan-500 text-sm py-2 px-3 text-zinc-100 rounded-lg resize-none leading-relaxed"
                placeholder="Enter service details or metadata..."
              />
            </div>

            <div className="mt-2 p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl flex items-start gap-2 text-[11px] text-zinc-500 leading-normal">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                Edits on this panel automatically reflect in the canvas nodes and update connections immediately.
              </span>
            </div>
          </TabsContent>

          {/* Runtime Tab Content */}
          <TabsContent value="runtime" className="space-y-5 focus-visible:outline-none">
            {/* CPU Slider & Number synced */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold">CPU Allocation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={cpuDecimalString}
                    onChange={handleNumberInputChange}
                    step={0.01}
                    min={0.0}
                    max={1.0}
                    className="w-16 h-7 bg-zinc-900 border-zinc-800 text-center font-mono text-xs text-zinc-100 px-1 py-0.5 rounded-md focus-visible:ring-cyan-500 focus-visible:ring-1"
                  />
                  <span className="text-[10px] text-zinc-500 font-mono">units</span>
                </div>
              </div>

              <div className="py-2">
                <Slider
                  min={0}
                  max={100}
                  step={1}
                  value={[cpuPercent]}
                  onValueChange={handleSliderChange}
                  className="[&_[role=slider]]:bg-cyan-400 [&_[role=slider]]:w-4 [&_[role=slider]]:h-4 [&_[role=slider]]:border-zinc-900"
                />
              </div>

              <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                <span>0.00 (Idle)</span>
                <span>0.50 (Normal)</span>
                <span>1.00 (Max Capacity)</span>
              </div>
            </div>

            {/* Other Static Details for Aesthetics */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-3.5 space-y-2.5 text-xs text-zinc-400 font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-500">Memory Limit:</span>
                <span>{nodeData.memory ? `${nodeData.memory.toFixed(2)} GB` : 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Disk Volume:</span>
                <span>{nodeData.disk ? `${nodeData.disk.toFixed(2)} GB` : 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Region Zone:</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{nodeData.region || 'N/A'}</span>
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-zinc-900 text-[10px]">
                <span className="text-zinc-500">Cost Rate:</span>
                <span className="text-cyan-400 font-semibold">{nodeData.cost || 'N/A'}</span>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};
