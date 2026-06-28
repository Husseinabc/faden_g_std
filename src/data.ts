import { Camera, Filters, TrafficDataPoint, TopRankItem } from './types';

// The 10 billboard cameras shown in the mockup with realistic details
export const INITIAL_CAMERAS: Camera[] = [
  {
    id: 'exit-8-panorama',
    name: 'Exit 8 Panorama',
    location: 'Exit 8 Highway, Riyadh',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/exit8_panorama',
    baselineHourly: [
      0.08, 0.04, 0.02, 0.02, 0.05, 0.12, 0.35, 0.72, 0.82, 0.80,
      0.75, 0.52, 0.48, 0.50, 0.53, 0.62, 0.86, 0.96, 1.00, 0.92,
      0.85, 0.78, 0.58, 0.32
    ] // multiplier pattern for 24 hours (12am - 11pm)
  },
  {
    id: 'riyadh-park-approach',
    name: 'Riyadh Park Approach',
    location: 'Northern Ring Road, Riyadh',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/riyadh_park_approach',
    baselineHourly: [
      0.10, 0.05, 0.03, 0.02, 0.04, 0.10, 0.28, 0.65, 0.78, 0.75,
      0.70, 0.55, 0.50, 0.52, 0.55, 0.65, 0.88, 0.94, 0.98, 0.90,
      0.82, 0.75, 0.60, 0.35
    ]
  },
  {
    id: 'diplomatic-quarter-entry',
    name: 'Diplomatic Quarter Entry',
    location: 'DQ Main Boulevard, Riyadh',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/dq_entry',
    baselineHourly: [
      0.06, 0.03, 0.01, 0.01, 0.03, 0.08, 0.32, 0.75, 0.85, 0.82,
      0.74, 0.48, 0.45, 0.46, 0.50, 0.60, 0.84, 0.92, 0.95, 0.88,
      0.80, 0.72, 0.52, 0.28
    ]
  },
  {
    id: 'diriyah-gate-route',
    name: 'Diriyah Gate Route',
    location: 'Wadi Hanifah Road, Diriyah',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/diriyah_gate',
    baselineHourly: [
      0.09, 0.04, 0.02, 0.01, 0.04, 0.11, 0.30, 0.68, 0.80, 0.78,
      0.72, 0.50, 0.46, 0.48, 0.52, 0.62, 0.85, 0.95, 0.96, 0.91,
      0.84, 0.76, 0.55, 0.30
    ]
  },
  {
    id: 'olaya-district-screen',
    name: 'Olaya District Screen',
    location: 'Olaya Street, Commercial Hub',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/olaya_screen',
    baselineHourly: [
      0.07, 0.03, 0.02, 0.01, 0.04, 0.09, 0.25, 0.60, 0.75, 0.78,
      0.82, 0.65, 0.58, 0.60, 0.62, 0.70, 0.88, 0.94, 0.95, 0.89,
      0.81, 0.73, 0.50, 0.25
    ]
  },
  {
    id: 'airport-road-gateway',
    name: 'Airport Road Gateway',
    location: 'King Khalid Airport Road',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/airport_gateway',
    baselineHourly: [
      0.12, 0.06, 0.04, 0.03, 0.06, 0.15, 0.38, 0.70, 0.75, 0.72,
      0.68, 0.50, 0.46, 0.48, 0.50, 0.58, 0.78, 0.85, 0.90, 0.86,
      0.80, 0.72, 0.62, 0.40
    ]
  },
  {
    id: 'tahlia-street-led',
    name: 'Tahlia Street LED',
    location: 'Prince Muhammad Bin Abdulaziz Rd',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/tahlia_led',
    baselineHourly: [
      0.05, 0.02, 0.01, 0.01, 0.03, 0.07, 0.22, 0.55, 0.68, 0.72,
      0.75, 0.62, 0.55, 0.58, 0.60, 0.68, 0.84, 0.90, 0.92, 0.86,
      0.78, 0.70, 0.45, 0.20
    ]
  },
  {
    id: 'ring-road-junction',
    name: 'Ring Road Junction',
    location: 'Eastern Ring Road Exit 15',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/ring_road_junction',
    baselineHourly: [
      0.08, 0.04, 0.03, 0.02, 0.05, 0.12, 0.32, 0.62, 0.70, 0.68,
      0.64, 0.48, 0.44, 0.45, 0.48, 0.55, 0.76, 0.84, 0.88, 0.82,
      0.76, 0.68, 0.54, 0.30
    ]
  },
  {
    id: 'king-fahd-road-north',
    name: 'King Fahd Road North',
    location: 'King Fahd Rd near KAFD',
    status: 'online',
    streamUrl: 'rtsp://stream.fadenmedia.com/king_fahd_north',
    baselineHourly: [
      0.09, 0.05, 0.03, 0.02, 0.04, 0.10, 0.30, 0.60, 0.68, 0.65,
      0.60, 0.45, 0.40, 0.42, 0.45, 0.52, 0.72, 0.80, 0.84, 0.78,
      0.72, 0.65, 0.50, 0.28
    ]
  },
  {
    id: 'kafd-boulevard',
    name: 'KAFD Boulevard',
    location: 'King Abdullah Financial District',
    status: 'offline', // Start with one offline as per "9/10" cameras online
    streamUrl: 'rtsp://stream.fadenmedia.com/kafd_boulevard',
    baselineHourly: [
      0.04, 0.02, 0.01, 0.01, 0.02, 0.06, 0.20, 0.50, 0.62, 0.65,
      0.70, 0.58, 0.52, 0.54, 0.56, 0.62, 0.78, 0.85, 0.88, 0.82,
      0.74, 0.66, 0.40, 0.18
    ]
  }
];

// Target totals to match the mockup:
// Total Vehicles: ~3,915,388
// Impressions: ~7,147,439 (average multiplier 1.825)
export const MOCKUP_TARGET_TOTALS: Record<string, { vehicles: number; impressions: number }> = {
  'exit-8-panorama': { vehicles: 463541, impressions: 846000 },
  'riyadh-park-approach': { vehicles: 444500, impressions: 811000 },
  'diplomatic-quarter-entry': { vehicles: 434200, impressions: 792400 },
  'diriyah-gate-route': { vehicles: 434200, impressions: 792400 },
  'olaya-district-screen': { vehicles: 432900, impressions: 790000 },
  'airport-road-gateway': { vehicles: 425000, impressions: 775600 },
  'tahlia-street-led': { vehicles: 371200, impressions: 677400 },
  'ring-road-junction': { vehicles: 330500, impressions: 603100 },
  'king-fahd-road-north': { vehicles: 294600, impressions: 537600 },
  'kafd-boulevard': { vehicles: 284800, impressions: 519700 },
};

// Generate historical database of traffic records (grouped hourly for 30 days)
// To maintain performance, we will model the sums directly based on selected filters,
// but generate a fine-grained 24h pattern dynamically based on the camera multipliers.
export function getFilteredData(
  cameras: Camera[],
  filters: Filters,
  liveIncrements: Record<string, number>
) {
  // Let's decide scale factor based on period
  let periodMultiplier = 1.0;
  if (filters.period === 'today') {
    periodMultiplier = 1.0 / 30.0; // 1 day of 30 days
  } else if (filters.period === '7days') {
    periodMultiplier = 7.0 / 30.0; // 7 days of 30 days
  } else if (filters.period === '30days') {
    periodMultiplier = 30.0 / 30.0;
  } else {
    periodMultiplier = 1.0; // All days
  }

  // Filter cameras
  const activeCameras = filters.billboardId === 'all'
    ? cameras
    : cameras.filter(c => c.id === filters.billboardId);

  // Define total vehicles & impressions for these active cameras based on target totals
  let totalVehicles = 0;
  let totalImpressions = 0;

  const cameraTotals: Record<string, { vehicles: number; impressions: number }> = {};

  activeCameras.forEach(cam => {
    const target = MOCKUP_TARGET_TOTALS[cam.id] || { vehicles: 300000, impressions: 550000 };
    // Add live updates to the target values if online
    const increment = cam.status === 'online' ? (liveIncrements[cam.id] || 0) : 0;
    
    // Scale by period
    let v = Math.round((target.vehicles + increment) * periodMultiplier);
    let imp = Math.round((target.impressions + increment * 1.825) * periodMultiplier);

    // Apply time of day filter if any
    if (filters.timeRange === 'morning_peak') {
      // 6 AM - 9 AM represents roughly 22% of daily traffic
      v = Math.round(v * 0.22);
      imp = Math.round(imp * 0.22);
    } else if (filters.timeRange === 'evening_peak') {
      // 4 PM - 7 PM (16:00 to 19:00) represents roughly 31% of daily traffic
      v = Math.round(v * 0.31);
      imp = Math.round(imp * 0.31);
    } else if (filters.timeRange === 'peak_hours') {
      // Combined peak hours (6-9 AM, 4-7 PM) represent roughly 53%
      v = Math.round(v * 0.53);
      imp = Math.round(imp * 0.53);
    }

    cameraTotals[cam.id] = { vehicles: v, impressions: imp };
    totalVehicles += v;
    totalImpressions += imp;
  });

  // Calculate 24h pattern (TrafficDataPoint[])
  // We distribute totalVehicles and totalImpressions across 24 hours based on the average baselineHourly pattern
  const hourlyData: TrafficDataPoint[] = Array.from({ length: 24 }, (_, hour) => {
    // Sum multipliers for this hour for active cameras
    const sumMultipliers = activeCameras.reduce((sum, cam) => sum + cam.baselineHourly[hour], 0);
    const avgMultiplier = activeCameras.length > 0 ? sumMultipliers / activeCameras.length : 0;
    
    return {
      hour,
      vehicles: 0,
      impressions: 0,
      isDay: hour >= 6 && hour < 18,
      isWeekend: false, // will handle in split ratios
    };
  });

  // Normalize hourlyData so the sum of hourly vehicles matches totalVehicles
  const totalMultiplierSum = hourlyData.reduce((sum, pt) => {
    // Compute representative multiplier for this hour
    const hrMult = activeCameras.reduce((s, c) => s + c.baselineHourly[pt.hour], 0);
    return sum + hrMult;
  }, 0);

  hourlyData.forEach(pt => {
    if (totalMultiplierSum > 0) {
      const hrMult = activeCameras.reduce((s, c) => s + c.baselineHourly[pt.hour], 0);
      const ratio = hrMult / totalMultiplierSum;
      pt.vehicles = Math.round(totalVehicles * ratio);
      pt.impressions = Math.round(totalImpressions * ratio);
    }
  });

  // Day vs Night split (mockup has ~67% day and ~33% night)
  let dayVehicles = 0;
  let nightVehicles = 0;
  hourlyData.forEach(pt => {
    if (pt.isDay) dayVehicles += pt.vehicles;
    else nightVehicles += pt.vehicles;
  });

  // Weekdays vs Weekends split (mockup has ~75% weekdays and ~25% weekends)
  const weekdayVehicles = Math.round(totalVehicles * 0.75);
  const weekendVehicles = totalVehicles - weekdayVehicles;

  // Busiest Feed
  let busiestFeedName = 'None';
  let busiestFeedCount = 0;
  activeCameras.forEach(cam => {
    const tot = cameraTotals[cam.id];
    if (tot && tot.vehicles > busiestFeedCount) {
      busiestFeedCount = tot.vehicles;
      busiestFeedName = cam.name;
    }
  });

  // Peak Hour
  let peakHourNum = 18; // Default 6 PM
  let peakHourCount = 0;
  hourlyData.forEach(pt => {
    if (pt.vehicles > peakHourCount) {
      peakHourCount = pt.vehicles;
      peakHourNum = pt.hour;
    }
  });

  return {
    totalVehicles,
    totalImpressions,
    busiestFeedName,
    busiestFeedCount,
    peakHourNum,
    peakHourCount,
    hourlyData,
    cameraTotals,
    splits: {
      dayPct: totalVehicles > 0 ? Math.round((dayVehicles / totalVehicles) * 100) : 0,
      nightPct: totalVehicles > 0 ? 100 - Math.round((dayVehicles / totalVehicles) * 100) : 0,
      weekdayPct: 75,
      weekendPct: 25,
    }
  };
}

// Generate Rankings (Top 3) for different metrics:
// 1. Daytime (6am - 6pm)
// 2. Nighttime (6pm - 6am)
// 3. Weekdays
// 4. Weekends
export function getTopRankings(
  cameras: Camera[],
  filters: Filters,
  liveIncrements: Record<string, number>
): {
  daytime: TopRankItem[];
  nighttime: TopRankItem[];
  weekdays: TopRankItem[];
  weekends: TopRankItem[];
} {
  // We can compute ranks by sorting active cameras
  // To match mockup exactly:
  // Daytime top 3: Exit 8 Panorama, Riyadh Park Approach, Diriyah Gate Route (with values around 304K, 301K, 289K)
  // Nighttime top 3: Exit 8 Panorama, Diplomatic Quarter Entry, Olaya District Screen (values 158K, 152K, 151K)
  // Weekdays top 3: Exit 8 Panorama, Riyadh Park Approach, Olaya District Screen (values 346K, 336K, 334K)
  // Weekends top 3: Exit 8 Panorama, Diriyah Gate Route, Airport Road Gateway (values 116K, 110K, 110K)

  const activeCameras = cameras; // Rankings show all cameras or matching ones

  // Helper to scale values based on period
  let periodMultiplier = 1.0;
  if (filters.period === 'today') periodMultiplier = 1.0 / 30.0;
  else if (filters.period === '7days') periodMultiplier = 7.0 / 30.0;

  const calculateForCamera = (cam: Camera, type: 'day' | 'night' | 'weekday' | 'weekend') => {
    const target = MOCKUP_TARGET_TOTALS[cam.id] || { vehicles: 300000, impressions: 550000 };
    const live = cam.status === 'online' ? (liveIncrements[cam.id] || 0) : 0;
    const baseValue = filters.metric === 'vehicles' ? target.vehicles : target.impressions;
    const liveVal = filters.metric === 'vehicles' ? live : live * 1.825;
    
    const combinedVal = (baseValue + liveVal) * periodMultiplier;

    if (type === 'day') {
      // Day is ~67% for Exit 8, but we add minor variance per camera
      const pct = cam.id === 'riyadh-park-approach' ? 0.68 : cam.id === 'diriyah-gate-route' ? 0.67 : 0.65;
      return Math.round(combinedVal * pct);
    } else if (type === 'night') {
      const pct = cam.id === 'exit-8-panorama' ? 0.35 : cam.id === 'diplomatic-quarter-entry' ? 0.35 : 0.34;
      return Math.round(combinedVal * pct);
    } else if (type === 'weekday') {
      return Math.round(combinedVal * 0.75);
    } else {
      return Math.round(combinedVal * 0.25);
    }
  };

  const mapToRankItems = (list: { id: string; name: string; val: number }[]): TopRankItem[] => {
    const sorted = [...list].sort((a, b) => b.val - a.val);
    const topVal = sorted[0]?.val || 1;
    return sorted.slice(0, 3).map((item, index) => ({
      rank: index + 1,
      id: item.id,
      name: item.name,
      value: item.val,
      percentage: Math.round((item.val / topVal) * 100),
    }));
  };

  const daytimeList = activeCameras.map(c => ({ id: c.id, name: c.name, val: calculateForCamera(c, 'day') }));
  const nighttimeList = activeCameras.map(c => ({ id: c.id, name: c.name, val: calculateForCamera(c, 'night') }));
  const weekdaysList = activeCameras.map(c => ({ id: c.id, name: c.name, val: calculateForCamera(c, 'weekday') }));
  const weekendsList = activeCameras.map(c => ({ id: c.id, name: c.name, val: calculateForCamera(c, 'weekend') }));

  return {
    daytime: mapToRankItems(daytimeList),
    nighttime: mapToRankItems(nighttimeList),
    weekdays: mapToRankItems(weekdaysList),
    weekends: mapToRankItems(weekendsList),
  };
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatCompactNumber(num: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(num);
}

export function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}
