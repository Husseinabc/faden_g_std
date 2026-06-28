import React, { useState, useEffect } from 'react';
import { Camera, Filters } from './types';
import { INITIAL_CAMERAS, getFilteredData, formatNumber } from './data';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import KPICards from './components/KPICards';
import LocationComparison from './components/LocationComparison';
import DonutSplits from './components/DonutSplits';
import HourlyPattern from './components/HourlyPattern';
import TopRankings from './components/TopRankings';
import HoardingMonitoring from './components/HoardingMonitoring';
import HoardingSettings from './components/HoardingSettings';
import { ArrowDownToLine, RefreshCw, AlertCircle, Menu, X, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'monitoring' | 'settings'>('dashboard');
  const [cameras, setCameras] = useState<Camera[]>(INITIAL_CAMERAS);
  
  // Sidebar overlay for mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Global filters state
  const [filters, setFilters] = useState<Filters>({
    billboardId: 'all',
    period: 'all',
    timeRange: 'all',
    metric: 'vehicles',
  });

  // Simulated live ingestion ticks
  const [isSimulating, setIsSimulating] = useState(true);
  const [liveIncrements, setLiveIncrements] = useState<Record<string, number>>({});
  const [latestTickTime, setLatestTickTime] = useState<Date | null>(new Date());
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  // Interval hook for simulation
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setLiveIncrements(prev => {
        const next = { ...prev };
        cameras.forEach(cam => {
          if (cam.status === 'online') {
            // Add a randomized batch of detected vehicles to this specific camera
            const current = next[cam.id] || 0;
            const added = Math.floor(Math.random() * 45) + 15; // 15 to 60 vehicle detections
            next[cam.id] = current + added;
          }
        });
        return next;
      });
      setLatestTickTime(new Date());
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating, cameras]);

  // Compute aggregated filtered statistics
  const stats = getFilteredData(cameras, filters, liveIncrements);

  // Reset/Refresh baseline data
  const handleRefresh = () => {
    setLiveIncrements({});
    setLatestTickTime(new Date());
    setExportNotice('Metrics refreshed successfully.');
    setTimeout(() => setExportNotice(null), 3000);
  };

  // Export current view data to a download-ready real CSV file
  const handleExportCSV = () => {
    try {
      const activeCameras = filters.billboardId === 'all'
        ? cameras
        : cameras.filter(c => c.id === filters.billboardId);

      // Create CSV Headers
      let csvContent = 'data:text/csv;charset=utf-8,';
      csvContent += 'Billboard ID,Hoarding Name,Location,Status,Stream Protocol,Vehicles Count,Estimated Impressions,Calculated Peak Hour,Daytime Ratio,Nighttime Ratio\n';

      activeCameras.forEach(cam => {
        const tot = stats.cameraTotals[cam.id] || { vehicles: 0, impressions: 0 };
        const peakHr = formatNumber(stats.peakHourCount);
        const dayRatio = `${stats.splits.dayPct}%`;
        const nightRatio = `${stats.splits.nightPct}%`;
        
        const row = [
          cam.id,
          `"${cam.name.replace(/"/g, '""')}"`,
          `"${cam.location.replace(/"/g, '""')}"`,
          cam.status,
          cam.streamUrl.split('://')[0].toUpperCase(),
          tot.vehicles,
          tot.impressions,
          `"${stats.peakHourNum}:00"`,
          dayRatio,
          nightRatio
        ].join(',');
        
        csvContent += row + '\n';
      });

      // Trigger browser download via virtual anchor
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `faden_traffic_report_${filters.period}_2026.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportNotice('CSV Report downloaded successfully!');
      setTimeout(() => setExportNotice(null), 3000);
    } catch (e) {
      console.error(e);
      alert('Failed to generate CSV report.');
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans text-slate-800">
      
      {/* Mobile sidebar toggle rail header */}
      <div className="lg:hidden absolute top-3.5 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm text-slate-600 focus:outline-none"
        >
          {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Sidebar - Desktop & Mobile Drawer overlay */}
      <div className={`fixed inset-0 z-40 transform lg:transform-none lg:static ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } transition-transform duration-300 ease-in-out`}>
        {/* Backdrop for mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
        <div className="relative z-50 h-full">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsSidebarOpen(false); // Close mobile drawer on selection
            }}
            cameras={cameras}
          />
        </div>
      </div>

      {/* Main Panel Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <Header
          userEmail="fzahid@fadenmedia.com"
          onRefresh={handleRefresh}
          isSimulating={isSimulating}
          onToggleSimulation={() => setIsSimulating(!isSimulating)}
          latestTickTime={latestTickTime}
        />

        {/* Dynamic page content container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 relative">
          
          {/* Real-time Notice banner alert */}
          {exportNotice && (
            <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-2xl flex items-center space-x-2 border border-slate-800 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{exportNotice}</span>
            </div>
          )}

          {activeTab === 'dashboard' ? (
            <div className="space-y-6">
              {/* Secondary Subheader Title row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="pl-12 lg:pl-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    Menu
                  </span>
                  <h1 className="text-xl font-black text-slate-900 tracking-tight">
                    Traffic monitoring dashboard (2026)
                  </h1>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    id="btn-manual-refresh"
                    onClick={handleRefresh}
                    className="p-2 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-200 rounded-lg shadow-xs transition-colors"
                    title="Reset increments and reload raw baselines"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>

                  <button
                    id="btn-export-csv"
                    onClick={handleExportCSV}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-[#E52E2E] hover:bg-[#C92222] text-white text-xs font-black rounded-lg shadow-sm transition-colors cursor-pointer select-none"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Filters Panel Selectors */}
              <FilterBar
                cameras={cameras}
                filters={filters}
                setFilters={setFilters}
              />

              {/* Summary KPI Result Cards */}
              <KPICards
                totalVehicles={stats.totalVehicles}
                totalImpressions={stats.totalImpressions}
                busiestFeedName={stats.busiestFeedName}
                busiestFeedCount={stats.busiestFeedCount}
                peakHourNum={stats.peakHourNum}
                peakHourCount={stats.peakHourCount}
                metric={filters.metric}
              />

              {/* Middle Section: Comparison Horizontal chart and Donut splits */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <LocationComparison
                    cameras={cameras}
                    cameraTotals={stats.cameraTotals}
                    metric={filters.metric}
                    hourlyData={stats.hourlyData}
                  />
                </div>
                <div className="lg:col-span-1">
                  <DonutSplits
                    totalValue={filters.metric === 'vehicles' ? stats.totalVehicles : stats.totalImpressions}
                    splits={stats.splits}
                    metric={filters.metric}
                  />
                </div>
              </div>

              {/* Bottom Section: 24h Peak hours pattern vertical bar chart */}
              <div>
                <HourlyPattern
                  cameras={cameras}
                  globalFilters={filters}
                  liveIncrements={liveIncrements}
                />
              </div>

              {/* Top Rankings bottom panels */}
              <div className="space-y-3">
                <div className="border-b border-slate-200 pb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    Hoardings
                  </span>
                  <h4 className="text-sm font-bold text-slate-800">
                    Peak-hour and top-performing locations
                  </h4>
                </div>
                <TopRankings
                  cameras={cameras}
                  filters={filters}
                  liveIncrements={liveIncrements}
                />
              </div>
            </div>
          ) : activeTab === 'monitoring' ? (
            <HoardingMonitoring
              cameras={cameras}
              setCameras={setCameras}
              liveIncrements={liveIncrements}
            />
          ) : (
            <HoardingSettings
              cameras={cameras}
              setCameras={setCameras}
            />
          )}

        </main>
      </div>
    </div>
  );
}
