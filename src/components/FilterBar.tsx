import React from 'react';
import { Camera, Filters } from '../types';

interface FilterBarProps {
  cameras: Camera[];
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export default function FilterBar({ cameras, filters, setFilters }: FilterBarProps) {
  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      {/* Billboard */}
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          Billboard
        </label>
        <select
          id="select-billboard"
          value={filters.billboardId}
          onChange={(e) => handleFilterChange('billboardId', e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
        >
          <option value="all">All billboards</option>
          {cameras.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Period */}
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          Period
        </label>
        <select
          id="select-period"
          value={filters.period}
          onChange={(e) => handleFilterChange('period', e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
        >
          <option value="all">All days</option>
          <option value="today">Today</option>
          <option value="7days">Last 7 days</option>
          <option value="30days">Last 30 days (2026)</option>
        </select>
      </div>

      {/* Time */}
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          Time
        </label>
        <select
          id="select-time"
          value={filters.timeRange}
          onChange={(e) => handleFilterChange('timeRange', e.target.value as any)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
        >
          <option value="all">All hours</option>
          <option value="peak_hours">Peak hours (6-9 AM, 4-7 PM)</option>
          <option value="morning_peak">Morning peak (6-9 AM)</option>
          <option value="evening_peak">Evening peak (4-7 PM)</option>
        </select>
      </div>

      {/* Metric */}
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          Metric
        </label>
        <select
          id="select-metric"
          value={filters.metric}
          onChange={(e) => handleFilterChange('metric', e.target.value as any)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
        >
          <option value="vehicles">Vehicles</option>
          <option value="impressions">Estimated Impressions</option>
        </select>
      </div>
    </div>
  );
}
