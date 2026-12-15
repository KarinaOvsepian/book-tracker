export const BOOK_SORT = {
  RELEVANCE: 'relevance',
  NEWEST: 'new',
  OLDEST: 'old',
  TITLE: 'title',
} as const;

export type BookSort = (typeof BOOK_SORT)[keyof typeof BOOK_SORT];

export const BOOK_ENDPOINTS = {
  SEARCH: '/search.json',
  WORKS: '/works',
} as const;

export const BOOK_SEARCH = {
  DEFAULT_QUERY: 'subject:fiction',
  FIELDS: 'key,title,author_name,author_key,first_publish_year,cover_i',
} as const;

export const OPEN_LIBRARY_KEY_PREFIX = {
  WORK: '/works/',
  AUTHOR: '/authors/',
} as const;

export const COVER_SIZE = {
  SMALL: 'S',
  MEDIUM: 'M',
  LARGE: 'L',
} as const;

export type CoverSize = (typeof COVER_SIZE)[keyof typeof COVER_SIZE];
