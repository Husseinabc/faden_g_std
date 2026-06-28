import React from 'react';
import { Camera, Filters, TopRankItem } from '../types';
import { getTopRankings, formatNumber } from '../data';

interface TopRankingsProps {
  cameras: Camera[];
  filters: Filters;
  liveIncrements: Record<string, number>;
}

export default function TopRankings({
  cameras,
  filters,
  liveIncrements,
}: TopRankingsProps) {
  const rankings = getTopRankings(cameras, filters, liveIncrements);

  const renderRankList = (title: string, list: TopRankItem[]) => {
    return (
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between select-none hover:border-slate-300 transition-all">
        {/* Card Header */}
        <div className="border-b border-slate-100 pb-3 mb-3">
          <span className="text-[9px] font-bold text-[#E52E2E] uppercase tracking-widest bg-[#E52E2E]/10 px-2 py-0.5 rounded-full">
            Top 3
          </span>
          <h4 className="text-xs font-bold text-slate-800 mt-1.5 truncate" title={title}>
            {title}
          </h4>
        </div>

        {/* List items */}
        <div className="space-y-4">
          {list.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between">
                {/* Left Side: Rank and Name */}
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-black ${
                    item.rank === 1
                      ? 'bg-amber-100 text-amber-700'
                      : item.rank === 2
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-orange-50 text-orange-700'
                  }`}>
                    {item.rank}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate" title={item.name}>
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {item.percentage}% of top feed volume
                    </p>
                  </div>
                </div>

                {/* Right Side: Value */}
                <div className="text-right shrink-0">
                  <p className="text-xs font-black text-slate-900 font-mono">
                    {formatNumber(item.value)}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.rank === 1
                      ? 'bg-amber-400'
                      : item.rank === 2
                      ? 'bg-slate-400'
                      : 'bg-orange-400'
                  }`}
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {renderRankList('Highest traffic, day time', rankings.daytime)}
      {renderRankList('Highest traffic, night time', rankings.nighttime)}
      {renderRankList('Highest traffic, weekdays', rankings.weekdays)}
      {renderRankList('Highest traffic, weekends', rankings.weekends)}
    </div>
  );
}
