import React from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { TopBar } from '../components/layout/TopBar';
import { LeftRail } from '../components/layout/LeftRail';
import { RightPanel } from '../components/layout/RightPanel';
import { GraphCanvas } from '../components/canvas/GraphCanvas';
import { useGraph } from '../hooks/useGraph';
import { useAppStore } from '../store/useAppStore';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CanvasPage: React.FC = () => {
  const { isLoading, error, refetch } = useGraph();
  const setErrorSimulated = useAppStore((state) => state.setErrorSimulated);

  return (
    <ReactFlowProvider>
      <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
        {/* Top Bar header */}
        <TopBar />

        {/* Main Workspace layout */}
        <div className="flex flex-1 overflow-hidden relative">
          {/* Left Static Navbar Icons */}
          <LeftRail />

          {/* Dotted ReactFlow Canvas View */}
          <main className="flex-grow h-full flex flex-col relative overflow-hidden bg-zinc-950">
            {/* Loading Skeleton/Spinner Overlay */}
            {isLoading && (
              <div className="absolute inset-0 bg-zinc-950/90 z-20 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
                <span className="text-xs text-zinc-400 font-mono tracking-wider uppercase">
                  Fetching topology data...
                </span>
              </div>
            )}

            {/* Error Overlay screen */}
            {error && !isLoading && (
              <div className="absolute inset-0 bg-zinc-950/95 z-20 flex flex-col items-center justify-center p-6 text-center select-none border border-zinc-900 rounded-2xl m-4">
                <div className="p-4 bg-red-950/20 border border-red-900/40 rounded-full text-red-500 mb-4">
                  <AlertTriangle className="w-7 h-7" />
                </div>
                <h2 className="text-base font-bold text-zinc-200 mb-1">Network Connection Failure</h2>
                <p className="text-xs text-zinc-500 max-w-sm mb-6 leading-relaxed">
                  {error instanceof Error ? error.message : "An error occurred while resolving network topology."}
                </p>
                <div className="flex gap-3">
                  <Button
                    onClick={() => refetch()}
                    variant="outline"
                    className="bg-zinc-900 border-zinc-850 hover:bg-zinc-800 text-xs px-4"
                  >
                    Retry Query
                  </Button>
                  <Button
                    onClick={() => setErrorSimulated(false)}
                    className="bg-cyan-500 text-zinc-950 hover:bg-cyan-400 font-bold text-xs px-4"
                  >
                    Disable Simulated Error
                  </Button>
                </div>
              </div>
            )}

            {/* Render Canvas if no error, or overlay is transparent */}
            <GraphCanvas />
          </main>

          {/* Right sidebar split with app selection list + node inspector drawer */}
          <RightPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
};
