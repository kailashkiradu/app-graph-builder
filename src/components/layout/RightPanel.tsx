import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useApps } from '../../hooks/useApps';
import { NodeInspector } from '../inspector/NodeInspector';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '../ui/sheet';
import { Input } from '../ui/input';
import { Search, ChevronRight, Menu, AppWindow } from 'lucide-react';
import { cn } from '../../lib/utils';

export const RightPanel: React.FC = () => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const setSelectedAppId = useAppStore((state) => state.setSelectedAppId);
  const isMobilePanelOpen = useAppStore((state) => state.isMobilePanelOpen);
  const setMobilePanelOpen = useAppStore((state) => state.setMobilePanelOpen);

  const { data: apps, isLoading } = useApps();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter apps by search term
  const filteredApps = apps?.filter((app) =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  // Inner content reused in both Desktop and Mobile sheets
  const renderContent = () => (
    <div className="flex flex-col h-full gap-4 overflow-y-auto pr-1">
      {/* App List Card */}
      <div className="flex flex-col bg-zinc-950 border border-zinc-900 rounded-2xl p-4 shadow-xl shrink-0">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <AppWindow className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Applications
            </h3>
          </div>
          <span className="text-[10px] text-zinc-500 font-mono">
            {apps?.length || 0} configured
          </span>
        </div>

        {/* Search Input */}
        <div className="relative mb-3.5">
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
          <Input
            type="text"
            placeholder="Search applications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8.5 h-9 bg-zinc-900 border-zinc-850 focus-visible:ring-cyan-500 text-xs text-zinc-200 rounded-xl placeholder:text-zinc-650"
          />
        </div>

        {/* List of apps */}
        <div className="flex flex-col gap-1 max-h-40 overflow-y-auto custom-scrollbar">
          {isLoading ? (
            <div className="space-y-1.5 py-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-8 bg-zinc-900/60 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredApps.length === 0 ? (
            <div className="text-center py-4 text-xs text-zinc-600">
              No applications found
            </div>
          ) : (
            filteredApps.map((app) => {
              const isActive = app.id === selectedAppId;
              return (
                <button
                  key={app.id}
                  onClick={() => setSelectedAppId(app.id)}
                  className={cn(
                    "flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium text-left transition-all duration-200 border",
                    isActive
                      ? "bg-cyan-950/20 text-cyan-400 border-cyan-950/65 shadow-inner"
                      : "text-zinc-400 hover:bg-zinc-900/40 hover:text-zinc-200 border-transparent"
                  )}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      isActive ? "bg-cyan-400" : "bg-zinc-700"
                    )} />
                    <span className="truncate">{app.name}</span>
                  </div>
                  <ChevronRight className={cn(
                    "w-3 h-3 transition-transform",
                    isActive ? "text-cyan-400 translate-x-0.5" : "text-zinc-650"
                  )} />
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Node Inspector Section */}
      <div className="flex-1 min-h-[300px]">
        <NodeInspector />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop View Sidebar Panel */}
      <aside className="hidden lg:flex flex-col w-[320px] p-4 border-l border-zinc-900 bg-zinc-950 shrink-0 select-none z-10 h-full overflow-hidden">
        {renderContent()}
      </aside>

      {/* Mobile Drawer (Sheet) controlled by Zustand */}
      <Sheet open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
        <SheetContent side="right" className="w-[310px] sm:w-[350px] bg-zinc-950 border-l border-zinc-900 p-4 pt-10 text-zinc-100 z-50">
          <SheetTitle className="sr-only">App Selector and Node Inspector</SheetTitle>
          <SheetDescription className="sr-only">Configure apps and service metrics</SheetDescription>
          {renderContent()}
        </SheetContent>
      </Sheet>

      {/* Floating Toggle Button for Drawer (only visible on small viewports) */}
      <button
        onClick={() => setMobilePanelOpen(!isMobilePanelOpen)}
        className="lg:hidden fixed bottom-6 right-6 flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500 text-zinc-950 shadow-2xl hover:bg-cyan-400 hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Menu className="w-5.5 h-5.5" />
      </button>
    </>
  );
};
