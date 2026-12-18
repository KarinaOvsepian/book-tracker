export const CATALOG_QUERY_KEY = {
  SEARCH: 'q',
  SORT: 'sort',
  PAGE: 'page',
} as const;

export const CATALOG_STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  INVALID_QUERY: 'invalid_query',
  ERROR: 'error',
} as const;

export type CatalogStatus = (typeof CATALOG_STATUS)[keyof typeof CATALOG_STATUS];

export const CATALOG_LIMITS = {
  MAX_PAGES: 100,
  MIN_SEARCH_LENGTH: 3,
} as const;

export const CATALOG_LOCALE = 'uk-UA';
