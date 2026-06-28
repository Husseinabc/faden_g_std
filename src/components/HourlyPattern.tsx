import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Camera } from '../types';
import { formatNumber, formatCompactNumber, getFilteredData, formatHour } from '../data';

interface HourlyPatternProps {
  cameras: Camera[];
  globalFilters: any;
  liveIncrements: Record<string, number>;
}

export default function HourlyPattern({
  cameras,
  globalFilters,
  liveIncrements,
}: HourlyPatternProps) {
  const [localBillboardId, setLocalBillboardId] = useState<string>('all');

  // Compute filtered hourly data for either the globally selected billboard or this card's local selection override
  const activeBillboardId = localBillboardId === 'all' ? globalFilters.billboardId : localBillboardId;
  const derivedFilters = {
    ...globalFilters,
    billboardId: activeBillboardId,
  };

  const { hourlyData } = getFilteredData(cameras, derivedFilters, liveIncrements);

  // Find max value to calculate color ratios
  const maxVal = Math.max(...hourlyData.map(d => d.vehicles), 1);

  // Helper to determine cell colors based on volume
  const getBarColor = (val: number) => {
    const ratio = val / maxVal;
    if (ratio < 0.15) return '#FCD34D'; // Yellow-amber
    if (ratio < 0.4) return '#F59E0B';  // Orange-amber
    if (ratio < 0.7) return '#F97316';  // Orange
    if (ratio < 0.85) return '#EF4444'; // Red
    return '#DC2626';                   // Darker red for peak
  };

  // Convert hour number to readable tick format (12 AM, 1 AM, etc.)
  const chartData = hourlyData.map(pt => ({
    hourNum: pt.hour,
    hourLabel: formatHour(pt.hour),
    value: globalFilters.metric === 'vehicles' ? pt.vehicles : pt.impressions,
  }));

  // Custom Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow-lg border border-slate-800">
          <p className="font-mono text-center">
            {data.hourLabel}: <span className="text-amber-400 font-bold">{formatNumber(data.value)}</span> {globalFilters.metric === 'vehicles' ? 'vehicles' : 'impressions'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col w-full select-none">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 mb-4 gap-3">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Selected Scope
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-0.5">
            Peak hours
          </h4>
        </div>

        {/* Local Board filter */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">
            Hoarding
          </span>
          <select
            id="select-local-hoarding"
            value={localBillboardId}
            onChange={(e) => setLocalBillboardId(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
          >
            <option value="all">All hoardings (Synced)</option>
            {cameras.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" vertical={false} />
            <XAxis
              dataKey="hourLabel"
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              interval={0}
              tick={(props) => {
                const { x, y, payload } = props;
                // Render every hour text rotated, matching the mockup beautifully!
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      dy={10}
                      textAnchor="end"
                      fill="#64748b"
                      fontSize={10}
                      fontWeight={500}
                      transform="rotate(-45)"
                    >
                      {payload.value}
                    </text>
                  </g>
                );
              }}
              height={50}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCompactNumber}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.02)' }} />
            <Bar
              dataKey="value"
              radius={[4, 4, 0, 0]}
              barSize={20}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.value)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
