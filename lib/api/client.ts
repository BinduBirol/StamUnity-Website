import { siteConfig } from "@/lib/site";

export class ApiNotConfiguredError extends Error {
  constructor() {
    super("The community API URL is not configured.");
    this.name = "ApiNotConfiguredError";
  }
}

export class ApiError extends Error {
  readonly status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

interface ApiFetchOptions {
  /** Seconds before Next.js revalidates the cached response. Defaults to 5 minutes. */
  revalidate?: number;
  /** Abort the request after this many milliseconds. */
  timeoutMs?: number;
}

/**
 * Thin, reusable JSON fetch helper for the future Cloudflare Worker API.
 * Works in Server Components and on edge runtimes (plain `fetch`, no Node-only APIs).
 */
export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const base = siteConfig.communityApiUrl.replace(/\/+$/, "");
  if (!base) throw new ApiNotConfiguredError();

  const response = await fetch(`${base}${path.startsWith("/") ? path : `/${path}`}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: options.revalidate ?? 300 },
    signal: AbortSignal.timeout(options.timeoutMs ?? 8000),
  });

  if (!response.ok) {
    throw new ApiError(`The community API responded with status ${response.status}.`, response.status);
  }
  return (await response.json()) as T;
}
