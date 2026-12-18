import { API_CONFIG } from '@/shared/config/constants';

export class HttpError extends Error {
  readonly status: number;
  readonly statusText: string;

  constructor(status: number, statusText: string, message?: string) {
    super(message || `HTTP Error ${status}: ${statusText}`);
    this.name = 'HttpError';
    this.status = status;
    this.statusText = statusText;
  }
}

export type QueryParams = Record<string, string | number | boolean | undefined | null>;

export interface RequestConfig extends Omit<RequestInit, 'body'> {
  baseUrl?: string;
  params?: QueryParams;
  body?: unknown;
}

function buildUrl(endpoint: string, baseUrl: string, params?: QueryParams): string {
  const url = new URL(endpoint, baseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

async function request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
  const { baseUrl = API_CONFIG.OPEN_LIBRARY_BASE_URL, params, body, headers, ...restInit } = config;

  const url = buildUrl(endpoint, baseUrl, params);

  const requestHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...(headers as Record<string, string>),
  };

    if (body !== undefined) {
        requestHeaders['Content-Type'] = 'application/json';
    }

    const timeoutSignal = AbortSignal.timeout(API_CONFIG.DEFAULT_TIMEOUT_MS);
    const signal = restInit.signal
        ? AbortSignal.any([restInit.signal, timeoutSignal])
        : timeoutSignal;

    const response = await fetch(url, {
        ...restInit,
        signal,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText);
  }

  return (await response.json()) as T;
}

export const httpClient = {
  get: <T>(endpoint: string, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: 'GET' }),

  post: <T>(endpoint: string, body: unknown, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: 'POST', body }),

  put: <T>(endpoint: string, body: unknown, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: 'PUT', body }),

  patch: <T>(endpoint: string, body: unknown, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: 'PATCH', body }),

  delete: <T>(endpoint: string, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: 'DELETE' }),
};
