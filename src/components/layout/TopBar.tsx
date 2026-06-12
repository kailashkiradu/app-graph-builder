import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useGraph } from '../../hooks/useGraph';
import { useReactFlow } from '@xyflow/react';
import { Button } from '../ui/button';
import { useApps } from '../../hooks/useApps';
import { ChevronDown, PlusCircle, Maximize2, AlertTriangle, AlertCircle, Share2, Moon } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { GraphNode } from '../../types/graph';

// Generate a random node outside of the component render cycle to maintain function purity
const createRandomNode = (index: number): GraphNode => {
  const id = `node-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const isDbNode = Math.random() > 0.5;
  const type = isDbNode ? 'dbNode' : 'serviceNode';
  const label = isDbNode ? `DB Node ${index}` : `Service ${index}`;

  return {
    id,
    type,
    position: {
      x: 100 + Math.random() * 100,
      y: 100 + Math.random() * 200,
    },
    data: {
      label,
      status: 'Healthy',
      cpu: 10 + Math.floor(Math.random() * 40),
      memory: 0.12 * (Math.floor(Math.random() * 8) + 1),
      disk: 10.0 + Math.floor(Math.random() * 100),
      region: 'us-east-1',
      cost: '$0.03/HR',
      provider: 'aws',
      activeResourceTab: 'CPU',
      description: 'Dynamically created node on the graph editor.',
    },
  };
};

export const TopBar: React.FC = () => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const setSelectedAppId = useAppStore((state) => state.setSelectedAppId);
  const isErrorSimulated = useAppStore((state) => state.isErrorSimulated);
  const setErrorSimulated = useAppStore((state) => state.setErrorSimulated);

  const { data: apps } = useApps();
  const { addNode } = useGraph();
  const { fitView } = useReactFlow();

  const activeApp = apps?.find((a) => a.id === selectedAppId);

  const graphLength = () => {
    return document.querySelectorAll('.react-flow__node').length;
  };

  const handleAddNode = () => {
    const nextIndex = graphLength() + 1;
    const newNode = createRandomNode(nextIndex);
    addNode(newNode);
  };

  return (
    <header className="flex items-center justify-between h-14 px-6 border-b border-zinc-900 bg-zinc-950/85 backdrop-blur-md select-none text-zinc-100 z-10 shrink-0">
      {/* Left section: App Brand and App Selector */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-zinc-100 text-zinc-950 font-bold text-sm shadow-inner overflow-hidden">
          <span className="bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 w-full h-full absolute opacity-20" />
          <svg className="w-4 h-4 fill-zinc-900 z-10" viewBox="0 0 24 24">
            <path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99z" />
          </svg>
        </div>

        {/* Custom Mini Dropdown styled like the screenshot */}
        <div className="relative group">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900 text-xs font-semibold cursor-pointer transition-all">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>{activeApp?.name || selectedAppId}</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
          </div>

          {/* Dropdown Options List */}
          <div className="absolute left-0 mt-1.5 w-52 rounded-xl bg-zinc-950 border border-zinc-850 py-1.5 shadow-2xl hidden group-hover:block z-50">
            {apps?.map((app) => (
              <button
                key={app.id}
                onClick={() => setSelectedAppId(app.id)}
                className={cn(
                  "flex items-center gap-2 w-full px-3 py-1.5 text-left text-xs transition-colors",
                  app.id === selectedAppId
                    ? "bg-zinc-900 text-zinc-100 font-semibold"
                    : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                )}
              >
                <div className={cn("w-1.5 h-1.5 rounded-full", app.id === selectedAppId ? "bg-cyan-400" : "bg-transparent")} />
                {app.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Center: Canvas Builder control actions */}
      <div className="flex items-center gap-2">
        {/* Fit View Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => fitView({ padding: 0.2, duration: 400 })}
          className="bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900 hover:text-zinc-100 text-xs gap-1.5 px-3 py-1 h-8 rounded-lg"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Fit View</span>
        </Button>

        {/* Add Node Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleAddNode}
          className="bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900 hover:text-zinc-100 text-xs gap-1.5 px-3 py-1 h-8 rounded-lg"
        >
          <PlusCircle className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Add Node</span>
        </Button>

        {/* Simulate API Error Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setErrorSimulated(!isErrorSimulated)}
          className={cn(
            "text-xs gap-1.5 px-3 py-1 h-8 rounded-lg transition-all duration-300",
            isErrorSimulated
              ? "bg-red-950/45 border-red-800 text-red-400 hover:bg-red-900/50"
              : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
          )}
        >
          {isErrorSimulated ? <AlertCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5 text-yellow-500/80" />}
          <span>{isErrorSimulated ? 'Fix API' : 'Simulate Error'}</span>
        </Button>
      </div>

      {/* Right section: Placeholder Actions (Share, Theme, profile avatar) */}
      <div className="flex items-center gap-3">
        <button className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900/60 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900/60 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition-colors">
          <Moon className="w-4 h-4" />
        </button>
        
        {/* User avatar badge */}
        <div className="w-8 h-8 rounded-full border border-zinc-800 overflow-hidden bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shadow-md">
          KN
        </div>
      </div>
    </header>
  );
};
