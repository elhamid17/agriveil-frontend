// src/hooks/use-alertes.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Alerte {
  id:         string;
  type:       'critical' | 'warning' | 'info' | 'ok';
  title:      string;
  message:    string;
  device_id:  string;
  created_at: string;
  read:       boolean;
  status:     string;
}

export function useAlertes() {
  return useQuery({
    queryKey: ['alerts'],
    queryFn:  () => apiClient<Alerte[]>('/alerts'),
    refetchInterval: 30000,
  });
}

export function useActiveAlertes() {
  return useQuery({
    queryKey: ['alerts', 'active'],
    queryFn:  () => apiClient<Alerte[]>('/alerts?status=ACTIVE'),
    refetchInterval: 30000,
  });
}