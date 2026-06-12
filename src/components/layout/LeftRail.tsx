import React from 'react';
import { Database, Network, Activity, Settings2, Sliders, LayoutDashboard, Terminal } from 'lucide-react';
import { cn } from '../../lib/utils';

// Custom GitHub icon SVG to avoid library discrepancies
const GithubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LeftRail: React.FC = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Network, label: 'Topology', active: false },
    { icon: Database, label: 'Databases', active: false },
    { icon: Activity, label: 'Telemetry', active: false },
    { icon: Terminal, label: 'CLI', active: false },
    { icon: Sliders, label: 'Controls', active: false },
    { icon: Settings2, label: 'Settings', active: false },
  ];

  return (
    <aside className="hidden sm:flex flex-col items-center justify-between w-14 py-4 border-r border-zinc-900 bg-zinc-950 text-zinc-400 select-none z-10 shrink-0">
      {/* Top Section: Branding or Hub */}
      <div className="flex flex-col items-center gap-6">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-850 hover:border-zinc-700 transition-all shadow-inner"
        >
          <GithubIcon className="w-4 h-4" />
        </a>

        {/* Separator */}
        <div className="w-6 h-px bg-zinc-900" />

        {/* Navigation Actions */}
        <nav className="flex flex-col gap-2.5">
          {navItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <button
                key={index}
                title={item.label}
                className={cn(
                  "relative group flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200",
                  item.active
                    ? "bg-cyan-950/40 text-cyan-400 border border-cyan-900/50 shadow-inner"
                    : "hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent"
                )}
              >
                <IconComponent className="w-4.5 h-4.5" />
                
                {/* Custom Tooltip */}
                <div className="absolute left-14 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-850 text-[10px] font-medium text-zinc-300 shadow-2xl scale-0 group-hover:scale-100 origin-left transition-all duration-150 whitespace-nowrap z-50 pointer-events-none">
                  {item.label}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: connection status or details */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative group cursor-help">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
          <div className="absolute left-6 bottom-0 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-850 text-[10px] text-zinc-400 shadow-2xl scale-0 group-hover:scale-100 origin-bottom-left transition-all duration-150 whitespace-nowrap z-50 pointer-events-none">
            All Services Operational
          </div>
        </div>
        <span className="text-[9px] font-semibold font-mono text-zinc-600">v1.0</span>
      </div>
    </aside>
  );
};
