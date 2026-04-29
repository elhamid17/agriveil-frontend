import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Alerte {
  _id:       string;
  type:      'TEMPERATURE_HIGH' | 'TEMPERATURE_LOW' | 'HUMIDITY_SOIL_LOW' | 'HUMIDITY_AIR_LOW' | 'BATTERY_LOW' | 'DEVICE_INACTIVE' | 'IRRIGATION_DONE';
  severity:  'INFO' | 'WARNING' | 'CRITICAL';
  status:    'ACTIVE' | 'RESOLVED' | 'IGNORED';
  message:   string;
  device_id: string;
  createdAt: string;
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

export function useResolveAlerte() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (alertId: string) =>
      apiClient(`/alerts/${alertId}/resolve`, { method: 'PATCH' }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  });
}