import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from 'recharts';
import { Camera } from '../types';
import { formatNumber, formatCompactNumber, MOCKUP_TARGET_TOTALS } from '../data';

interface LocationComparisonProps {
  cameras: Camera[];
  cameraTotals: Record<string, { vehicles: number; impressions: number }>;
  metric: 'vehicles' | 'impressions';
  hourlyData: { hour: number; vehicles: number; impressions: number }[];
}

export default function LocationComparison({
  cameras,
  cameraTotals,
  metric,
  hourlyData,
}: LocationComparisonProps) {
  const [viewType, setViewType] = useState<'bars' | 'trend'>('bars');

  // Prepare data for the horizontal bar chart
  const barData = cameras.map(cam => {
    const tot = cameraTotals[cam.id] || { vehicles: 0, impressions: 0 };
    return {
      id: cam.id,
      name: cam.name,
      value: metric === 'vehicles' ? tot.vehicles : tot.impressions,
    };
  }).sort((a, b) => b.value - a.value);

  // Prepare data for the trend chart (24 hour profile)
  const trendData = hourlyData.map(pt => ({
    time: pt.hour === 0 ? '12 AM' : pt.hour === 12 ? '12 PM' : pt.hour > 12 ? `${pt.hour - 12} PM` : `${pt.hour} AM`,
    value: metric === 'vehicles' ? pt.vehicles : pt.impressions,
  }));

  // Custom Tooltip for horizontal bar chart
  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow-lg border border-slate-800">
          <p className="font-bold mb-1">{payload[0].payload.name}</p>
          <p className="font-mono text-emerald-400">
            {formatNumber(payload[0].value)} {metric === 'vehicles' ? 'vehicles' : 'impressions'}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom Tooltip for trend line chart
  const CustomTrendTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow-lg border border-slate-800">
          <p className="font-bold mb-1">{payload[0].payload.time}</p>
          <p className="font-mono text-[#E52E2E]">
            {formatNumber(payload[0].value)} {metric === 'vehicles' ? 'vehicles' : 'impressions'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full select-none">
      {/* Header with Switcher */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            By Hoarding
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-0.5">
            Traffic comparison
          </h4>
        </div>

        {/* Toggle buttons */}
        <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            id="btn-view-bars"
            onClick={() => setViewType('bars')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              viewType === 'bars'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Bars
          </button>
          <button
            id="btn-view-trend"
            onClick={() => setViewType('trend')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              viewType === 'trend'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Trend
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="flex-1 min-h-[300px] flex items-center justify-center">
        {viewType === 'bars' ? (
          <ResponsiveContainer width="100%" height={360}>
            <BarChart
              data={barData}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            >
              <XAxis
                type="number"
                tickFormatter={formatCompactNumber}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#64748b"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={140}
              />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.02)' }} />
              <Bar
                dataKey="value"
                fill="#E52E2E"
                radius={[0, 4, 4, 0]}
                barSize={14}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height={360}>
            <AreaChart
              data={trendData}
              margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
            >
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E52E2E" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#E52E2E" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="time"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={10}
                tickFormatter={formatCompactNumber}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTrendTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#E52E2E"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#trendGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
