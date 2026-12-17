import { authorRepository, type Author } from '@/entities/author';
import { bookRepository, type BookDetails } from '@/entities/book';
import { useBookPrefetch } from '@/features/prefetch-book';
import { HttpError } from '@/shared';
import {
  onScopeDispose,
  ref,
  shallowReadonly,
  toValue,
  watch,
  type MaybeRefOrGetter,
  type Ref,
} from 'vue';

export const BOOK_DETAILS_ERROR = {
  NOT_FOUND: 'not_found',
  NETWORK: 'network',
} as const;

export type BookDetailsError = (typeof BOOK_DETAILS_ERROR)[keyof typeof BOOK_DETAILS_ERROR];

export interface UseBookDetailsReturn {
  book: Readonly<Ref<BookDetails | null>>;
  authors: Readonly<Ref<Author[]>>;
  isLoading: Readonly<Ref<boolean>>;
  error: Readonly<Ref<BookDetailsError | null>>;
  retry: () => void;
}

const WORK_ID_PATTERN = /^OL\d+W$/i;

function isValidWorkId(workId: string): boolean {
  return WORK_ID_PATTERN.test(workId);
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

function isNotFoundError(error: unknown): boolean {
  return error instanceof HttpError && error.status === 404;
}

export function useBookDetails(workId: MaybeRefOrGetter<string>): UseBookDetailsReturn {
  const bookRef = ref<BookDetails | null>(null);
  const authorsRef = ref<Author[]>([]);
  const isLoadingRef = ref(false);
  const errorRef = ref<BookDetailsError | null>(null);
  const { getPrefetchedBook } = useBookPrefetch();

  let activeController: AbortController | null = null;

  function resetState(): void {
    bookRef.value = null;
    authorsRef.value = [];
    isLoadingRef.value = false;
    errorRef.value = null;
  }

  function beginRequest(): AbortController {
    activeController?.abort();

    const controller = new AbortController();
    activeController = controller;
    return controller;
  }

  function isActiveRequest(controller: AbortController): boolean {
    return activeController === controller;
  }

  async function loadDetails(nextWorkId: string): Promise<void> {
    const controller = beginRequest();

    resetState();

    const prefetchedBook = getPrefetchedBook(nextWorkId);

    if (prefetchedBook) {
      bookRef.value = prefetchedBook.book;
      authorsRef.value = prefetchedBook.authors;
      return;
    }

    if (!isValidWorkId(nextWorkId)) {
      errorRef.value = BOOK_DETAILS_ERROR.NOT_FOUND;
      return;
    }

    isLoadingRef.value = true;

    try {
      const book = await bookRepository.getBookByWorkId(nextWorkId, controller.signal);

      if (!isActiveRequest(controller)) {
        return;
      }

      let authors: Author[] = [];

      try {
        authors = await authorRepository.getAuthorsByIds(book.authorIds, controller.signal);
      } catch (error) {
        if (controller.signal.aborted) {
          throw error;
        }
      }

      if (!isActiveRequest(controller)) {
        return;
      }

      bookRef.value = book;
      authorsRef.value = authors;
    } catch (error) {
      if (!isActiveRequest(controller) || isAbortError(error)) {
        return;
      }

      errorRef.value = isNotFoundError(error)
        ? BOOK_DETAILS_ERROR.NOT_FOUND
        : BOOK_DETAILS_ERROR.NETWORK;
    } finally {
      if (isActiveRequest(controller)) {
        isLoadingRef.value = false;
      }
    }
  }

  function retry(): void {
    void loadDetails(toValue(workId));
  }

  watch(
    () => toValue(workId),
    (nextWorkId) => {
      void loadDetails(nextWorkId);
    },
    { immediate: true }
  );

  onScopeDispose(() => {
    activeController?.abort();
    activeController = null;
  });

  return {
    book: shallowReadonly(bookRef),
    authors: shallowReadonly(authorsRef),
    isLoading: shallowReadonly(isLoadingRef),
    error: shallowReadonly(errorRef),
    retry,
  };
}
