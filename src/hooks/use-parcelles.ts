// src/hooks/use-parcelles.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Parcelle {
  id:         string;
  name:       string;
  surface:    number;
  culture:    string;
  tenant_id:  string;
  latitude:   number;
  longitude:  number;
  statut:     'active' | 'inactive';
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
    mutationFn: (data: Omit<Parcelle, 'id' | 'tenant_id'>) =>
      apiClient<Parcelle>('/parcelles', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: parcelleKeys.all }),
  });
}

export function useUpdateParcelle(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Parcelle>) =>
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