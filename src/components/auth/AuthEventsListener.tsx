'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { authEvents } from '@/lib/api-client';
import { jwtDecode } from 'jwt-decode';

export function AuthEventsListener() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    function onUnauthorized() {
      logout();
      router.push('/login');
    }

    window.addEventListener(authEvents.UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(authEvents.UNAUTHORIZED_EVENT, onUnauthorized);
  }, [logout, router]);

  useEffect(() => {
    if (!token) return;

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    try {
      const payload = jwtDecode<{ exp?: number }>(token);
      const expMs = (payload.exp ?? 0) * 1000;

      if (!expMs || Number.isNaN(expMs)) return;

      const now = Date.now();
      const skewMs = 30_000; // évite les effets de bord proches de l'expiration
      const delay = expMs - now - skewMs;

      if (delay <= 0) {
        logout();
        router.push('/login');
        return;
      }

      timeoutId = setTimeout(() => {
        logout();
        router.push('/login');
      }, delay);
    } catch {
      logout();
      router.push('/login');
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [logout, router, token]);

  return null;
}

