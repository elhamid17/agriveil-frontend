const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://agriveil-api-gateway.onrender.com';

export type ApiErrorBody = {
  message?: string;
  error?: string;
  statusCode?: number;
  code?: string;
  details?: unknown;
};

export class ApiError extends Error {
  status: number;
  body: ApiErrorBody | string | null;

  constructor(message: string, status: number, body: ApiErrorBody | string | null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

const UNAUTHORIZED_EVENT = 'agriveil:unauthorized';

function emitUnauthorized() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
}

function getTokenFromPersistedStore(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('agriveil-auth');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.token ?? null;
  } catch {
    return null;
  }
}

function withTimeout(signal: AbortSignal | null | undefined, timeoutMs: number) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timeoutId),
  };
}

async function safeParseBody(response: Response) {
  const contentType = response.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');

  if (response.status === 204) return null;

  try {
    return isJson ? await response.json() : await response.text();
  } catch {
    return null;
  }
}

export async function apiClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getTokenFromPersistedStore();
  const timeoutMs = 15_000;
  const { signal, cleanup } = withTimeout(options.signal, timeoutMs);

  try {
    const response = await fetch(`${API_URL}/api/v1${endpoint}`, {
      ...options,
      signal,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const body = await safeParseBody(response);

    if (!response.ok) {
      const message =
        typeof body === 'string'
          ? body
          : (body as ApiErrorBody | null)?.message ??
            (body as ApiErrorBody | null)?.error ??
            `Erreur HTTP ${response.status}`;

      if (response.status === 401) emitUnauthorized();

      throw new ApiError(message, response.status, body);
    }

    return body as T;
  } finally {
    cleanup();
  }
}

export const authEvents = {
  UNAUTHORIZED_EVENT,
};