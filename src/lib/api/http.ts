// Thin fetch wrapper. Features never call fetch directly: they go through
// feature services (features/<name>/services) that use this client.
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string, // machine code the UI maps to a translated message
    message?: string,
    public details?: unknown,
  ) {
    super(message ?? code);
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? '/api';

type Query = Record<string, string | number | boolean | undefined | null>;

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  query?: Query;
  body?: unknown;
}

let onUnauthorized: (() => void) | undefined;
export const setUnauthorizedHandler = (fn: () => void) => {
  onUnauthorized = fn;
};

function buildUrl(path: string, query?: Query) {
  const url = new URL(
    `${BASE_URL}${path}`,
    typeof window === 'undefined' ? 'http://localhost' : window.location.origin,
  );
  Object.entries(query ?? {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  });
  return BASE_URL.startsWith('http') ? url.toString() : `${url.pathname}${url.search}`;
}

export async function http<T>(
  path: string,
  { query, body, headers, ...init }: RequestOptions = {},
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(buildUrl(path, query), {
      credentials: 'include',
      ...init,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'network');
  }

  if (res.status === 401) onUnauthorized?.();
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new ApiError(res.status, err.code ?? 'generic', err.message, err.details);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}
