import React, { useEffect, useState } from 'react';
import { Radio, AlertCircle, Play, Pause, Video, Activity, Globe } from 'lucide-react';
import { Camera } from '../types';
import { formatNumber } from '../data';

interface HoardingMonitoringProps {
  cameras: Camera[];
  setCameras: React.Dispatch<React.SetStateAction<Camera[]>>;
  liveIncrements: Record<string, number>;
}

export default function HoardingMonitoring({
  cameras,
  setCameras,
  liveIncrements,
}: HoardingMonitoringProps) {
  const toggleStatus = (id: string) => {
    setCameras(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: c.status === 'online' ? 'offline' : 'online'
        };
      }
      return c;
    }));
  };

  return (
    <div className="space-y-6 select-none">
      {/* Tab Title header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Hoarding Monitoring
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time status, live stream links, and active computer vision analytics.
          </p>
        </div>
      </div>

      {/* Grid of camera cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cameras.map((cam) => {
          const isOnline = cam.status === 'online';
          const increment = isOnline ? (liveIncrements[cam.id] || 0) : 0;
          const liveTickRate = isOnline ? Math.floor((increment % 4) + 1) : 0;

          return (
            <div
              key={cam.id}
              className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isOnline
                  ? 'border-slate-200 shadow-sm hover:border-slate-300'
                  : 'border-slate-100 bg-slate-50/50 opacity-80'
              }`}
            >
              {/* Card top: Stylized Live Feed Screen */}
              <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                {isOnline ? (
                  <>
                    {/* Simulated live video static/interference */}
                    <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-black"></div>
                    
                    {/* Pulsating live radar scanline */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-500/30 animate-pulse pointer-events-none"></div>

                    {/* Stream title and live badge */}
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5 z-10">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[9px] font-black tracking-widest text-white uppercase bg-emerald-600/80 px-1.5 py-0.5 rounded">
                        LIVE COUNT
                      </span>
                    </div>

                    {/* Camera Name overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white z-10 bg-black/40 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-white/5">
                      <p className="text-[10px] font-bold truncate pr-2">{cam.name}</p>
                      <Activity className={`w-3.5 h-3.5 text-emerald-400 shrink-0 ${liveTickRate > 0 ? 'animate-bounce' : ''}`} />
                    </div>

                    {/* Real-time ticker counting up */}
                    <div className="text-center text-white z-10 px-4">
                      <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                        Active Vehicle Flow
                      </p>
                      <p className="text-3xl font-black font-mono tracking-tight text-emerald-400 mt-1">
                        +{formatNumber(increment)}
                      </p>
                      <p className="text-[9px] text-slate-500 mt-0.5 font-mono">
                        ~{liveTickRate} FPS tracking
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-slate-500 p-6 z-10">
                    <Pause className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-400">Stream Paused</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Camera feed is marked offline</p>
                  </div>
                )}
              </div>

              {/* Card Body & Info */}
              <div className="p-4 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-800 truncate pr-2">
                      {cam.name}
                    </h3>
                    <button
                      id={`btn-toggle-cam-status-${cam.id}`}
                      onClick={() => toggleStatus(cam.id)}
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full transition-colors ${
                        isOnline
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {isOnline ? 'Online' : 'Offline'}
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate flex items-center space-x-1">
                    <Globe className="w-3 h-3 shrink-0" />
                    <span>{cam.location}</span>
                  </p>
                </div>

                {/* Sub info parameters */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                      Stream Protocol
                    </p>
                    <p className="text-[10px] font-bold text-slate-700 font-mono truncate mt-0.5" title={cam.streamUrl}>
                      {cam.streamUrl.split('://')[0].toUpperCase()}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                      Confidence score
                    </p>
                    <p className="text-[10px] font-bold text-emerald-600 font-mono mt-0.5">
                      {isOnline ? '98.4% Acc' : '0.0%'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
