// src/hooks/use-analytics.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface AnalyticsPoint {
  recorded_at:   string;
  temperature:   number;
  humidity_air:  number;
  humidity_soil: number;
}

export interface AnalyticsStats {
  temperature_avg:  number;
  humidity_air_avg: number;
  humidity_soil_avg: number;
  water_used_today: number;
}

export function useAnalyticsStats() {
  return useQuery({
    queryKey: ['analytics', 'stats'],
    queryFn:  () => apiClient<AnalyticsStats>('/analytics/stats'),
    refetchInterval: 30000,
  });
}

export function useAnalyticsHistory(deviceId: string, hours = 24) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'history', hours],
    queryFn:  () => apiClient<AnalyticsPoint[]>(`/analytics/${deviceId}/history?hours=${hours}`),
    enabled:  !!deviceId,
  });
}

export function useAnalyticsHourly(deviceId: string, hours = 24) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'hourly', hours],
    queryFn:  () => apiClient<AnalyticsPoint[]>(`/analytics/${deviceId}/hourly?hours=${hours}`),
    enabled:  !!deviceId,
  });
}