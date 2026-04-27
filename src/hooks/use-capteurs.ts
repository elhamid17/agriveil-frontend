// src/hooks/use-capteurs.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Capteur {
  id:           string;
  name:         string;
  parcelle_id:  string;
  zone_id:      string;
  battery_level: number;
  statut:       'online' | 'offline';
  last_seen:    string;
}

export const capteurKeys = {
  all:           ['devices'] as const,
  byParcelle:    (id: string) => ['devices', 'parcelle', id] as const,
};

export function useCapteurs() {
  return useQuery({
    queryKey: capteurKeys.all,
    queryFn:  () => apiClient<Capteur[]>('/devices'),
  });
}

export function useCapteursByParcelle(parcelleId: string) {
  return useQuery({
    queryKey: capteurKeys.byParcelle(parcelleId),
    queryFn:  () => apiClient<Capteur[]>(`/devices/parcelle/${parcelleId}`),
    enabled:  !!parcelleId,
  });
}

export function useClaimCapteur() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { qr_token: string; name: string; parcelle_id: string; zone_id: string }) =>
      apiClient<Capteur>('/devices/claim', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: capteurKeys.all }),
  });
}

export function useProvisionDevice() {
  return useMutation({
    mutationFn: (data: { name: string; parcelle_id: string; zone_id: string }) =>
      apiClient<{ qr_token: string; device_id: string }>('/devices/provision', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
  });
}