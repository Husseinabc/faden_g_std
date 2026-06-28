import React from 'react';
import { Eye, Car, TrendingUp, Clock } from 'lucide-react';
import { formatNumber, formatHour } from '../data';

interface KPICardsProps {
  totalVehicles: number;
  totalImpressions: number;
  busiestFeedName: string;
  busiestFeedCount: number;
  peakHourNum: number;
  peakHourCount: number;
  metric: 'vehicles' | 'impressions';
}

export default function KPICards({
  totalVehicles,
  totalImpressions,
  busiestFeedName,
  busiestFeedCount,
  peakHourNum,
  peakHourCount,
  metric,
}: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      {/* Total Vehicles Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Total Vehicles
          </span>
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
            <Car className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
            {formatNumber(totalVehicles)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            7,200 hourly camera readings
          </p>
        </div>
      </div>

      {/* Estimated Impressions Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Estimated Impressions
          </span>
          <div className="w-8 h-8 rounded-lg bg-[#E52E2E]/5 flex items-center justify-center text-[#E52E2E] border border-[#E52E2E]/10">
            <Eye className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
            {formatNumber(totalImpressions)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Camera-detected opportunity to see
          </p>
        </div>
      </div>

      {/* Busiest Feed Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Busiest Feed
          </span>
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-black text-slate-900 tracking-tight truncate" title={busiestFeedName}>
            {busiestFeedName}
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            <span className="font-bold font-mono text-slate-700">{formatNumber(busiestFeedCount)}</span> {metric === 'vehicles' ? 'vehicles' : 'impressions'}
          </p>
        </div>
      </div>

      {/* Peak Hour Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Peak Hour
          </span>
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
            {formatHour(peakHourNum)}
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            <span className="font-bold font-mono text-slate-700">{formatNumber(peakHourCount)}</span> {metric === 'vehicles' ? 'vehicles' : 'impressions'}
          </p>
        </div>
      </div>
    </div>
  );
}
