import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Zone {
  zone_id:    string;
  name:       string;
  description?: string;
  device_ids: string[];
}

export interface Parcelle {
  _id:          string;
  tenant_id:    string;
  name:         string;
  culture_type: 'BLE' | 'MAIS' | 'LEGUMES' | 'VIGNE' | 'ARBRES' | 'SERRE' | 'AUTRE';
  surface_ha?:  number;
  status:       'ACTIVE' | 'INACTIVE';
  latitude?:    number;
  longitude?:   number;
  zones:        Zone[];
  active_devices_count: number;
  createdAt:    string;
  updatedAt:    string;
}

export interface CreateParcellePayload {
  name:         string;
  description?: string;
  culture_type?: Parcelle['culture_type'];
  surface_ha?:  number;
  address?:     string;
  latitude?:    number;
  longitude?:   number;
  zones?:       Omit<Zone, 'device_ids'>[];
}

export const parcelleKeys = {
  all:    ['parcelles'] as const,
  detail: (id: string) => ['parcelles', id] as const,
};

export function useParcelles() {
  return useQuery({
    queryKey: parcelleKeys.all,
    queryFn:  () => apiClient<Parcelle[]>('/parcelles'),
  });
}

export function useParcelle(id: string) {
  return useQuery({
    queryKey: parcelleKeys.detail(id),
    queryFn:  () => apiClient<Parcelle>(`/parcelles/${id}`),
    enabled:  !!id,
  });
}

export function useCreateParcelle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateParcellePayload) =>
      apiClient<Parcelle>('/parcelles', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: parcelleKeys.all }),
  });
}

export function useUpdateParcelle(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<CreateParcellePayload>) =>
      apiClient<Parcelle>(`/parcelles/${id}`, {
        method: 'PATCH',
        body:   JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: parcelleKeys.all });
      queryClient.invalidateQueries({ queryKey: parcelleKeys.detail(id) });
    },
  });
}

export function useAddZone(parcelleId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { zone_id: string; name: string; description?: string }) =>
      apiClient<Parcelle>(`/parcelles/${parcelleId}/zones`, {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: parcelleKeys.detail(parcelleId) }),
  });
}