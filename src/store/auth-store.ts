// src/store/auth-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  user_id:   string;
  tenant_id: string;
  role:      string;
  email:     string;
  exp:       number;
}

interface User {
  id:        string;
  email:     string;
  role:      string;
  tenant_id: string;
}

interface AuthState {
  token:           string | null;
  user:            User | null;
  isAuthenticated: boolean;
  login:           (token: string) => void;
  logout:          () => void;
}

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=${60 * 60 * 24 * 7}`;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token:           null,
      user:            null,
      isAuthenticated: false,

      login: (token: string) => {
        // Décoder le JWT pour extraire les infos utilisateur
        const payload = jwtDecode<JwtPayload>(token);
        const user: User = {
          id:        payload.user_id,
          email:     payload.email,
          role:      payload.role,
          tenant_id: payload.tenant_id,
        };
        setCookie('agriveil-token', token);
        set({ token, user, isAuthenticated: true });
      },

      logout: () => {
        deleteCookie('agriveil-token');
        set({ token: null, user: null, isAuthenticated: false });
      },
    }),
    { name: 'agriveil-auth' }
  )
);