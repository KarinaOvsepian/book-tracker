import { bookRepository } from '@/entities/book';
import type { Book, BookSearchResult } from '@/entities/book';
import { computed, onScopeDispose, shallowRef, toValue, watch } from 'vue';
import type { MaybeRefOrGetter } from 'vue';
import { CATALOG_LIMITS, CATALOG_STATUS } from './constants';
import type { CatalogStatus } from './constants';
import type { CatalogParams } from './queryParams';

const EMPTY_BOOKS: readonly Book[] = [];

export function useCatalogSearch(params: MaybeRefOrGetter<CatalogParams>) {
  const status = shallowRef<CatalogStatus>(CATALOG_STATUS.LOADING);
  const result = shallowRef<BookSearchResult | null>(null);

  let controller: AbortController | undefined;

  const items = computed(() => result.value?.items ?? EMPTY_BOOKS);
  const total = computed(() => result.value?.total ?? 0);
  const totalPages = computed(() =>
    Math.min(result.value?.totalPages ?? 0, CATALOG_LIMITS.MAX_PAGES)
  );

  async function load(): Promise<void> {
    controller?.abort();

    const currentController = new AbortController();
    controller = currentController;
    status.value = CATALOG_STATUS.LOADING;

    const { query, sort, page } = toValue(params);

    try {
      const response = await bookRepository.searchBooks({
        query,
        sort,
        page,
        signal: currentController.signal,
      });

      if (currentController.signal.aborted) {
        return;
      }

      result.value = response;
      status.value = CATALOG_STATUS.SUCCESS;
    } catch {
      if (currentController.signal.aborted) {
        return;
      }

      status.value = CATALOG_STATUS.ERROR;
    }
  }

  function retry(): void {
    void load();
  }

  watch(
    [() => toValue(params).query, () => toValue(params).sort, () => toValue(params).page],
    load,
    { immediate: true }
  );

  onScopeDispose(() => {
    controller?.abort();
  });

  return { status, items, total, totalPages, retry };
}
