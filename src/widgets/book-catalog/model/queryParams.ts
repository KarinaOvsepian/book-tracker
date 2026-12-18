import { BOOK_SORT } from '@/entities/book';
import type { BookSort } from '@/entities/book';
import { PAGINATION_CONFIG } from '@/shared';
import type { LocationQuery, LocationQueryRaw, LocationQueryValue } from 'vue-router';
import { CATALOG_LIMITS, CATALOG_QUERY_KEY } from './constants';

export interface CatalogParams {
  query: string;
  sort: BookSort;
  page: number;
}

type RawQueryValue = LocationQueryValue | LocationQueryValue[] | undefined;

const POSITIVE_INTEGER_PATTERN = /^\d+$/;

function getFirstValue(raw: RawQueryValue): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value ?? '';
}

function parseSort(raw: RawQueryValue): BookSort {
  const value = getFirstValue(raw);
  return Object.values(BOOK_SORT).find((sort) => sort === value) ?? BOOK_SORT.RELEVANCE;
}

function parsePage(raw: RawQueryValue): number {
  const value = getFirstValue(raw);

  if (!POSITIVE_INTEGER_PATTERN.test(value)) {
    return PAGINATION_CONFIG.DEFAULT_PAGE;
  }

  const page = Number(value);

  if (page < PAGINATION_CONFIG.DEFAULT_PAGE) {
    return PAGINATION_CONFIG.DEFAULT_PAGE;
  }

  return Math.min(page, CATALOG_LIMITS.MAX_PAGES);
}

export function parseCatalogQuery(query: LocationQuery): CatalogParams {
  return {
    query: getFirstValue(query[CATALOG_QUERY_KEY.SEARCH]).trim(),
    sort: parseSort(query[CATALOG_QUERY_KEY.SORT]),
    page: parsePage(query[CATALOG_QUERY_KEY.PAGE]),
  };
}

export function buildCatalogQuery(params: CatalogParams): LocationQueryRaw {
  const query: LocationQueryRaw = {};

  if (params.query) {
    query[CATALOG_QUERY_KEY.SEARCH] = params.query;
  }

  if (params.sort !== BOOK_SORT.RELEVANCE) {
    query[CATALOG_QUERY_KEY.SORT] = params.sort;
  }

  if (params.page !== PAGINATION_CONFIG.DEFAULT_PAGE) {
    query[CATALOG_QUERY_KEY.PAGE] = String(params.page);
  }

  return query;
}
