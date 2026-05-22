import 'server-only';

export class UpstreamError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'UpstreamError';
  }
}

interface FetchJsonOptions {
  /** Abort after this many milliseconds. Defaults to 10s. */
  timeoutMs?: number;
  /** Next.js cache revalidation window, in seconds. */
  revalidate?: number;
  headers?: Record<string, string>;
}

/**
 * Fetch JSON from an upstream API with a timeout, a browser-like User-Agent
 * (some providers reject default fetch agents), and Next.js cache revalidation.
 */
export async function fetchJson<T>(url: string, options: FetchJsonOptions = {}): Promise<T> {
  const { timeoutMs = 10_000, revalidate, headers = {} } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent':
          'Mozilla/5.0 (compatible; MarketPulseCL/1.0; +https://github.com/catalvarezs)',
        ...headers,
      },
      ...(revalidate !== undefined ? { next: { revalidate } } : {}),
    });

    if (!res.ok) {
      throw new UpstreamError(`Upstream responded ${res.status} for ${url}`, res.status);
    }
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof UpstreamError) throw err;
    if (err instanceof Error && err.name === 'AbortError') {
      throw new UpstreamError(`Upstream timed out after ${timeoutMs}ms: ${url}`);
    }
    throw new UpstreamError(
      `Failed to reach upstream: ${err instanceof Error ? err.message : String(err)}`,
    );
  } finally {
    clearTimeout(timeout);
  }
}
