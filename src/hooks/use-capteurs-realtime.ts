// src/hooks/use-capteurs-realtime.ts
import { useEffect, useState } from 'react';
import { useSocket } from './use-socket';

export interface DonneeCapteur {
  capteurId: string;
  temperature?: number;
  humidite?: number;
  humidite_sol?: number;
  timestamp: string;
}

export function useCapteursRealtime(parcelleId: string) {
  const { socket, isConnected } = useSocket();
  const [donnees, setDonnees] = useState<Record<string, DonneeCapteur>>({});

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit('subscribe:parcelle', { parcelleId });

    socket.on('capteur:data', (data: DonneeCapteur) => {
      setDonnees((prev) => ({
        ...prev,
        [data.capteurId]: data,
      }));
    });

    return () => {
      socket.emit('unsubscribe:parcelle', { parcelleId });
      socket.off('capteur:data');
    };
  }, [socket, isConnected, parcelleId]);

  return { donnees, isConnected };
}