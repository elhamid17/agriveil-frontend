import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Capteur {
  _id:              string;
  device_id:        string;
  hardware_type:    string;
  sensor_type:      string;
  capabilities:     string[];
  firmware_version: string;
  status:           'PROVISIONED' | 'CLAIMED' | 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'RETIRED';
  tenant_id:        string | null;
  parcelle_id:      string | null;
  zone_id:          string | null;
  last_seen:        string | null;
  last_reading: {
    temperature?:   number;
    humidity_air?:  number;
    humidity_soil?: number;
    battery_level?: number;
    rssi?:          number;
    recorded_at:    string;
  } | null;
  config: {
    sampling_interval_sec: number;
    sleep_mode:            boolean;
    mqtt_topic:            string;
    alert_thresholds: {
      temperature_max:   number;
      humidity_soil_min: number;
      battery_min:       number;
    };
  };
  createdAt: string;
  updatedAt: string;
}

export interface ProvisionDevicePayload {
  hardware_type:    'ESP32' | 'RASPBERRY' | 'CUSTOM';
  sensor_type:      'TEMP' | 'HUMIDITY' | 'SOIL' | 'RAIN' | 'WIND' | 'LIGHT' | 'MULTI';
  capabilities:     string[];
  firmware_version: string;
}

export const capteurKeys = {
  all:        ['devices'] as const,
  byParcelle: (id: string) => ['devices', 'parcelle', id] as const,
  detail:     (id: string) => ['devices', id] as const,
};

export function useCapteurs() {
  return useQuery({
    queryKey: capteurKeys.all,
    queryFn:  () => apiClient<Capteur[]>('/devices'),
  });
}

export function useCapteur(deviceId: string) {
  return useQuery({
    queryKey: capteurKeys.detail(deviceId),
    queryFn:  () => apiClient<Capteur>(`/devices/${deviceId}`),
    enabled:  !!deviceId,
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
    mutationFn: (data: {
      qr_token:    string;
      name:        string;
      parcelle_id?: string;
      zone_id?:    string;
      location?: {
        label:     string;
        longitude: number;
        latitude:  number;
      };
    }) =>
      apiClient<Capteur>('/devices/claim', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: capteurKeys.all }),
  });
}

export function useProvisionDevice() {
  return useMutation({
    mutationFn: (data: ProvisionDevicePayload) =>
      apiClient<{
        device_id:         string;
        device_secret_raw: string;
        qr_token:          string;
        qr_url:            string;
      }>('/devices/provision', {
        method: 'POST',
        body:   JSON.stringify(data),
      }),
  });
}

export function useUpdateCapteurConfig(deviceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      sampling_interval_sec?: number;
      sleep_mode?:            boolean;
      alert_thresholds?: {
        temperature_max?:   number;
        humidity_soil_min?: number;
        battery_min?:       number;
      };
    }) =>
      apiClient<Capteur>(`/devices/${deviceId}/config`, {
        method: 'PATCH',
        body:   JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: capteurKeys.all });
      queryClient.invalidateQueries({ queryKey: capteurKeys.detail(deviceId) });
    },
  });
}