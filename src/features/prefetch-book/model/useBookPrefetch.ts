import { authorRepository } from '@/entities/author';
import { bookRepository } from '@/entities/book';
import {
  getCachedBook,
  inFlight,
  setCachedBook,
  type PrefetchedBookBundle,
} from './bookDetailsCache';

function loadBook(workId: string): Promise<PrefetchedBookBundle> {
  const existingRequest = inFlight.get(workId);

  if (existingRequest) {
    return existingRequest;
  }

  const request = Promise.resolve().then(async () => {
    const book = await bookRepository.getBookByWorkId(workId);
    const authors = await authorRepository.getAuthorsByIds(book.authorIds);
    const bundle = { book, authors };

    setCachedBook(workId, bundle);
    return bundle;
  });

  const trackedRequest = request.finally(() => {
    if (inFlight.get(workId) === trackedRequest) {
      inFlight.delete(workId);
    }
  });

  inFlight.set(workId, trackedRequest);
  return trackedRequest;
}

export function useBookPrefetch() {
  async function prefetchBook(workId: string): Promise<void> {
    if (getCachedBook(workId)) {
      return;
    }

    try {
      await loadBook(workId);
    } catch {
      // Prefetch failures are intentionally silent; the details page can retry on demand.
    }
  }

  function getPrefetchedBook(workId: string): PrefetchedBookBundle | null {
    return getCachedBook(workId);
  }

  return {
    prefetchBook,
    getPrefetchedBook,
  };
}
