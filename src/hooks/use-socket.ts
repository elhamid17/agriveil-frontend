// src/hooks/use-socket.ts
import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/auth-store';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:3003';

export function useSocket() {
  const { token, user } = useAuthStore();
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!user?.tenant_id) return;

    const socket = io(`${SOCKET_URL}/realtime`, {
      auth: { token },
      query: { tenant_id: user.tenant_id },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('✅ Socket connecté:', socket.id);
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('❌ Socket déconnecté');
      setIsConnected(false);
    });

    return () => {
      socket.disconnect();
    };
  }, [token, user?.tenant_id]);

  return { socket: socketRef.current, isConnected };
}
