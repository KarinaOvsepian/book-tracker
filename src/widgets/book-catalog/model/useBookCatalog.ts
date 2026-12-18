import { BOOK_SORT } from '@/entities/book';
import type { BookSort } from '@/entities/book';
import { useDebouncedRef } from '@/features/search-books';
import { PAGINATION_CONFIG } from '@/shared';
import { computed, ref, shallowRef, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { CATALOG_LIMITS } from './constants';
import { buildCatalogQuery, parseCatalogQuery } from './queryParams';
import type { CatalogParams } from './queryParams';
import { useCatalogSearch } from './useCatalogSearch';

export function useBookCatalog() {
  const route = useRoute();
  const router = useRouter();
  const catalogPath = route.path;

  const params = shallowRef<CatalogParams>(parseCatalogQuery(route.query));

  watch(
    () => route.query,
    (query) => {
      if (route.path === catalogPath) {
        params.value = parseCatalogQuery(query);
      }
    }
  );

  const search = useCatalogSearch(params);

  const searchText = ref(params.value.query);
  const debouncedSearchText = useDebouncedRef(searchText);

  watch(debouncedSearchText, (text) => {
    const query = text.trim();

    if (query === params.value.query) {
      return;
    }

    void router.replace({
      query: buildCatalogQuery({ ...params.value, query, page: PAGINATION_CONFIG.DEFAULT_PAGE }),
    });
  });

  watch(
    () => params.value.query,
    (query) => {
      if (query !== searchText.value.trim()) {
        searchText.value = query;
      }
    }
  );

  function navigate(next: CatalogParams): void {
    void router.push({ query: buildCatalogQuery(next) });
  }

  function setSort(sort: BookSort): void {
    if (sort === params.value.sort) {
      return;
    }

    navigate({ ...params.value, sort, page: PAGINATION_CONFIG.DEFAULT_PAGE });
  }

  function setPage(page: number): void {
    const nextPage = Math.min(
      Math.max(page, PAGINATION_CONFIG.DEFAULT_PAGE),
      CATALOG_LIMITS.MAX_PAGES
    );

    if (nextPage === params.value.page) {
      return;
    }

    navigate({ ...params.value, page: nextPage });
  }

  function resetFilters(): void {
    searchText.value = '';
    navigate({
      query: '',
      sort: BOOK_SORT.RELEVANCE,
      page: PAGINATION_CONFIG.DEFAULT_PAGE,
    });
  }

  return {
    ...search,
    searchText,
    sort: computed(() => params.value.sort),
    page: computed(() => params.value.page),
    setSort,
    setPage,
    resetFilters,
  };
}
