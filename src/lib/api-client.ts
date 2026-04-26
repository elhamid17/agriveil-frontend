// src/lib/api-client.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function getToken(): Promise<string | null> {
  // À adapter selon votre solution de stockage du JWT (cookie, localStorage, Zustand...)
  return localStorage.getItem('access_token');
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      // Le tenant_id est lu automatiquement depuis le JWT côté backend
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? `Erreur HTTP ${response.status}`);
  }

  return response.json() as Promise<T>;
}