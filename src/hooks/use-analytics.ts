import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface AnalyticsPoint {
  time:          string;
  temperature?:  number;
  humidity_air?: number;
  humidity_soil?: number;
  battery_level?: number;
}

export interface HourlyPoint {
  bucket:          string;
  avg_temperature?: number;
  avg_humidity_air?: number;
  avg_humidity_soil?: number;
}

export interface TenantStats {
  total_devices:  number;
  total_readings: number;
  first_reading:  string;
  last_reading:   string;
}

export function useTenantStats() {
  return useQuery({
    queryKey: ['analytics', 'stats'],
    queryFn:  () => apiClient<TenantStats>('/analytics/stats'),
    refetchInterval: 60000,
  });
}

export function useAnalyticsHistory(deviceId: string, hours = 24) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'history', hours],
    queryFn:  () =>
      apiClient<AnalyticsPoint[]>(
        `/analytics/${deviceId}/history?hours=${hours}`,
      ),
    enabled: !!deviceId,
  });
}

export function useAnalyticsHourly(deviceId: string, hours = 24) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'hourly', hours],
    queryFn:  () =>
      apiClient<HourlyPoint[]>(
        `/analytics/${deviceId}/hourly?hours=${hours}`,
      ),
    enabled: !!deviceId,
  });
}

export function useAnalyticsAverages(deviceId: string, hours = 24) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'averages', hours],
    queryFn:  () =>
      apiClient<{
        avg_temperature?:   number;
        avg_humidity_air?:  number;
        avg_humidity_soil?: number;
        min_battery?:       number;
        total_readings:     number;
      }>(`/analytics/${deviceId}/averages?hours=${hours}`),
    enabled: !!deviceId,
  });
}
export const useAnalyticsStats = useTenantStats;

