import React from 'react';
import { Bell, User, CloudLightning, RefreshCw, Moon, Sun, Laptop } from 'lucide-react';

interface HeaderProps {
  userEmail: string;
  onRefresh: () => void;
  isSimulating: boolean;
  onToggleSimulation: () => void;
  latestTickTime: Date | null;
}

export default function Header({
  userEmail,
  onRefresh,
  isSimulating,
  onToggleSimulation,
  latestTickTime,
}: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 select-none">
      {/* Left side info */}
      <div className="flex items-center space-x-4">
        <span className="text-slate-500 text-xs flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
          <span className="font-medium text-slate-700">Live Ingestion Active</span>
        </span>
        
        {latestTickTime && (
          <span className="text-[11px] text-slate-400 bg-slate-50 px-2 py-1 rounded border border-slate-100 font-mono">
            Last count: {latestTickTime.toLocaleTimeString()}
          </span>
        )}
      </div>

      {/* Right side tools */}
      <div className="flex items-center space-x-4">
        {/* Play/Pause Simulation Ticker */}
        <button
          id="btn-simulation"
          onClick={onToggleSimulation}
          className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            isSimulating
              ? 'bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100'
          }`}
          title={isSimulating ? "Pause real-time simulated counts" : "Start real-time simulated counts"}
        >
          <CloudLightning className={`w-3.5 h-3.5 ${isSimulating ? 'animate-bounce' : ''}`} />
          <span>{isSimulating ? 'Pause Stream' : 'Stream Live counts'}</span>
        </button>

        {/* Manual Refresh Trigger */}
        <button
          id="btn-refresh"
          onClick={onRefresh}
          className="p-2 hover:bg-slate-50 rounded-full text-slate-500 hover:text-slate-800 transition-colors"
          title="Refresh current baseline data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* Bell Alerts */}
        <div className="relative">
          <button className="p-2 hover:bg-slate-50 rounded-full text-slate-500 hover:text-slate-800 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E52E2E] rounded-full"></span>
          </button>
        </div>

        {/* Divider */}
        <div className="h-4 w-[1px] bg-slate-200"></div>

        {/* User profile info */}
        <div className="flex items-center space-x-2.5 pl-2">
          <div className="w-8 h-8 rounded-full bg-[#E52E2E]/10 flex items-center justify-center text-[#E52E2E] border border-[#E52E2E]/20">
            <User className="w-4 h-4" />
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-slate-800 tracking-tight">{userEmail.split('@')[0]}</p>
            <p className="text-[10px] text-slate-400 font-mono">{userEmail}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
