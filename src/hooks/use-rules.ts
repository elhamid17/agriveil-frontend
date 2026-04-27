// src/hooks/use-rules.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Rule {
  id:          string;
  name:        string;
  parcelle_id: string;
  zone_id:     string;
  heure:       string;
  duree:       number;
  condition:   string;
  active:      boolean;
  eau:         number;
}

export function useRules() {
  return useQuery({
    queryKey: ['rules'],
    queryFn:  () => apiClient<Rule[]>('/rules'),
  });
}

export function useToggleRule(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (active: boolean) =>
      apiClient<Rule>(`/rules/${id}`, {
        method: 'PATCH',
        body:   JSON.stringify({ active }),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['rules'] }),
  });
}