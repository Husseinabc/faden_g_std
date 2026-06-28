export interface Camera {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline';
  streamUrl: string;
  baselineHourly: number[]; // 24 values representing traffic pattern multiplier
}

export interface Filters {
  billboardId: string; // 'all' or camera ID
  period: 'all' | 'today' | '7days' | '30days';
  timeRange: 'all' | 'peak_hours' | 'morning_peak' | 'evening_peak';
  metric: 'vehicles' | 'impressions';
}

export interface TrafficDataPoint {
  hour: number; // 0-23
  vehicles: number;
  impressions: number;
  isDay: boolean;
  isWeekend: boolean;
}

export interface TopRankItem {
  rank: number;
  id: string;
  name: string;
  value: number;
  percentage: number;
}
