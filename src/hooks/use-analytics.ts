// src/hooks/use-analytics.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface AnalyticsPoint {
  recorded_at:   string;
  temperature:   number;
  humidity_air:  number;
  humidity_soil: number;
}

export function useAnalyticsHistory(deviceId: string) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'history'],
    queryFn:  () => apiClient<AnalyticsPoint[]>(`/analytics/${deviceId}/history`),
    enabled:  !!deviceId,
  });
}

export function useAnalyticsHourly(deviceId: string) {
  return useQuery({
    queryKey: ['analytics', deviceId, 'hourly'],
    queryFn:  () => apiClient<AnalyticsPoint[]>(`/analytics/${deviceId}/hourly`),
    enabled:  !!deviceId,
  });
}