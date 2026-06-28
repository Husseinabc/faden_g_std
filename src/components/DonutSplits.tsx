import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatCompactNumber } from '../data';

interface DonutSplitsProps {
  totalValue: number;
  splits: {
    dayPct: number;
    nightPct: number;
    weekdayPct: number;
    weekendPct: number;
  };
  metric: 'vehicles' | 'impressions';
}

export default function DonutSplits({
  totalValue,
  splits,
  metric,
}: DonutSplitsProps) {
  // Day / Night dataset
  const dayNightData = [
    { name: 'Day time', value: splits.dayPct, color: '#00B2FF' },
    { name: 'Night time', value: splits.nightPct, color: '#007AFF' },
  ];

  // Weekdays / Weekends dataset
  const weekdayWeekendData = [
    { name: 'Weekdays', value: splits.weekdayPct, color: '#4CD964' },
    { name: 'Weekends', value: splits.weekendPct, color: '#8E44AD' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 select-none">
      {/* Day vs Night Chart */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Traffic Split
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-0.5">
            Day vs night (2026)
          </h4>
        </div>

        {/* Chart body with absolute centered text */}
        <div className="flex-1 flex flex-col items-center justify-center mt-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Centered label */}
            <div className="absolute text-center">
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                {formatCompactNumber(totalValue)}
              </span>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Total
              </p>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dayNightData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {dayNightData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legends */}
          <div className="w-full mt-4 space-y-2.5">
            {dayNightData.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-xs border-b border-slate-50 pb-1.5">
                <span className="flex items-center space-x-2 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </span>
                <span className="font-bold text-slate-800 font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekdays vs Weekends Chart */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Traffic Split
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-0.5">
            Weekdays vs weekends (2026)
          </h4>
        </div>

        {/* Chart body with absolute centered text */}
        <div className="flex-1 flex flex-col items-center justify-center mt-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Centered label */}
            <div className="absolute text-center">
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                {formatCompactNumber(totalValue)}
              </span>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Total
              </p>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={weekdayWeekendData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {weekdayWeekendData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legends */}
          <div className="w-full mt-4 space-y-2.5">
            {weekdayWeekendData.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-xs border-b border-slate-50 pb-1.5">
                <span className="flex items-center space-x-2 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </span>
                <span className="font-bold text-slate-800 font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
