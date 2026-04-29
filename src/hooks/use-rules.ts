import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Condition {
  metric:   string;
  operator: 'lt' | 'gt' | 'eq';
  value:    number;
}

export interface Action {
  type:         string;
  valve_id:     string;
  duration_min: number;
}

export interface Rule {
  _id:            string;
  name:           string;
  tenant_id:      string;
  parcelle_id:    string;
  zone_id:        string;
  conditions:     Condition[];
  actions:        Action[];
  time_start?:    string;
  time_end?:      string;
  cron_schedule?: string;
  cooldown_min:   number;
  last_triggered?: string;
  status:         'ACTIVE' | 'INACTIVE';
  createdAt:      string;
}

export function useRules() {
  return useQuery({
    queryKey: ['rules'],
    queryFn:  () => apiClient<Rule[]>('/rules'),
  });
}

export function useRulesByParcelle(parcelleId: string) {
  return useQuery({
    queryKey: ['rules', 'parcelle', parcelleId],
    queryFn:  () => apiClient<Rule[]>(`/rules/parcelle/${parcelleId}`),
    enabled:  !!parcelleId,
  });
}

export function useCreateRule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Rule, '_id' | 'tenant_id' | 'last_triggered' | 'createdAt'>) =>
      apiClient<Rule>('/rules', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['rules'] }),
  });
}

export function useUpdateRule(ruleId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Rule>) =>
      apiClient<Rule>(`/rules/${ruleId}`, {
        method: 'PATCH',
        body:   JSON.stringify(data),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['rules'] }),
  });
}

export function useDeleteRule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ruleId: string) =>
      apiClient(`/rules/${ruleId}`, { method: 'DELETE' }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['rules'] }),
  });
}


export function useToggleRule(ruleId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (status: 'ACTIVE' | 'INACTIVE') =>
      apiClient<Rule>(`/rules/${ruleId}`, {
        method: 'PATCH',
        body:   JSON.stringify({ status }),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['rules'] }),
  });

}