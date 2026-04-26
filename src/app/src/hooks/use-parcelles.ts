// src/hooks/use-parcelles.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

// --- Types ---
export interface Parcelle {
  id: string;
  nom: string;
  surface: number;       // en hectares
  culture: string;
  tenant_id: string;     // géré automatiquement par le JWT
  capteurs: string[];    // IDs des capteurs associés
}

// --- Query Keys (centralisés pour éviter les fautes de frappe) ---
export const parcelleKeys = {
  all: ['parcelles'] as const,
  detail: (id: string) => ['parcelles', id] as const,
};

// --- Récupérer toutes les parcelles ---
export function useParcelles() {
  return useQuery({
    queryKey: parcelleKeys.all,
    queryFn: () => apiClient<Parcelle[]>('/parcelles'),
  });
}

// --- Récupérer une parcelle par ID ---
export function useParcelle(id: string) {
  return useQuery({
    queryKey: parcelleKeys.detail(id),
    queryFn: () => apiClient<Parcelle>(`/parcelles/${id}`),
    enabled: !!id,   // ne s'exécute pas si id est vide
  });
}

// --- Créer une nouvelle parcelle ---
export function useCreateParcelle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Parcelle, 'id' | 'tenant_id'>) =>
      apiClient<Parcelle>('/parcelles', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      // Invalide le cache → React Query refetch automatiquement la liste
      queryClient.invalidateQueries({ queryKey: parcelleKeys.all });
    },
  });
}