// src/hooks/use-capteurs-realtime.ts
import { useEffect, useState } from 'react';
import { useSocket } from './use-socket';

export interface DonneeCapteur {
  device_id:      string;
  temperature:    number;
  humidity_air:   number;
  humidity_soil:  number;
  battery_level:  number;
  recorded_at:    string;
}

export function useCapteursRealtime(parcelleId: string) {
  const { socket, isConnected } = useSocket();
  const [donnees, setDonnees] = useState<Record<string, DonneeCapteur>>({});

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit('subscribe:parcelle', { parcelleId });

    // Event corrigé : "sensor.reading" au lieu de "capteur:data"
    socket.on('sensor.reading', (data: DonneeCapteur) => {
      setDonnees((prev) => ({
        ...prev,
        [data.device_id]: data,
      }));
    });

    return () => {
      socket.emit('unsubscribe:parcelle', { parcelleId });
      socket.off('sensor.reading');
    };
  }, [socket, isConnected, parcelleId]);

  return { donnees, isConnected };
}