import type { Author } from '@/entities/author';
import type { BookDetails } from '@/entities/book';

export const BOOK_DETAILS_CACHE_CONFIG = {
  TTL_MS: 5 * 60 * 1000,
} as const;

export interface PrefetchedBookBundle {
  book: BookDetails;
  authors: Author[];
}

interface CacheEntry {
  bundle: PrefetchedBookBundle;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

export const inFlight = new Map<string, Promise<PrefetchedBookBundle>>();

export function getCachedBook(workId: string): PrefetchedBookBundle | null {
  const entry = cache.get(workId);

  if (!entry) {
    return null;
  }

  if (entry.expiresAt <= Date.now()) {
    cache.delete(workId);
    return null;
  }

  return entry.bundle;
}

export function setCachedBook(workId: string, bundle: PrefetchedBookBundle): void {
  cache.set(workId, {
    bundle,
    expiresAt: Date.now() + BOOK_DETAILS_CACHE_CONFIG.TTL_MS,
  });
}
