import React from 'react';
import { LayoutDashboard, Radio, Settings, AlertCircle, Database } from 'lucide-react';
import { Camera } from '../types';

interface SidebarProps {
  activeTab: 'dashboard' | 'monitoring' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'monitoring' | 'settings') => void;
  cameras: Camera[];
}

export default function Sidebar({ activeTab, setActiveTab, cameras }: SidebarProps) {
  const onlineCount = cameras.filter(c => c.status === 'online').length;
  const totalCount = cameras.length;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen shrink-0 text-slate-800 select-none">
      {/* Brand Header */}
      <div className="h-16 border-b border-slate-200 flex items-center px-6">
        <div className="flex items-center space-x-1">
          <span className="text-xl font-black tracking-tight text-[#E52E2E]">Faden</span>
          <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 tracking-wider">CMS</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-4 space-y-7">
        {/* Menu Section */}
        <div>
          <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Menu
          </div>
          <button
            id="nav-dashboards"
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'dashboard'
                ? 'bg-[#E52E2E]/10 text-[#E52E2E]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboards</span>
          </button>
        </div>

        {/* Monitoring Section */}
        <div>
          <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Monitoring
          </div>
          <button
            id="nav-monitoring"
            onClick={() => setActiveTab('monitoring')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'monitoring'
                ? 'bg-[#E52E2E]/10 text-[#E52E2E]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Hoarding Monitoring</span>
          </button>
        </div>

        {/* Settings Section */}
        <div>
          <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Hoardings
          </div>
          <button
            id="nav-settings"
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#E52E2E]/10 text-[#E52E2E]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Hoarding Settings</span>
          </button>
        </div>
      </div>

      {/* Feed Health Widget */}
      <div className="p-4 border-t border-slate-200">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>Feed health</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-600">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                <span>Cameras online</span>
              </span>
              <span className="font-bold text-slate-900">{onlineCount}/{totalCount}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600">
              <span>AI boxes</span>
              <span className="font-bold text-slate-900">10</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600">
              <span>Sampling</span>
              <span className="font-bold text-slate-900">Hourly</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600">
              <span>Dataset</span>
              <span className="font-bold text-slate-900">30 days</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
