import { READING_STATUS } from '@/entities/library-item';

export const LIBRARY_STATUS_FILTER = {
  ALL: 'all',
  WANT_TO_READ: READING_STATUS.WANT_TO_READ,
  READING: READING_STATUS.READING,
  COMPLETED: READING_STATUS.COMPLETED,
} as const;

export type LibraryStatusFilter =
  (typeof LIBRARY_STATUS_FILTER)[keyof typeof LIBRARY_STATUS_FILTER];

export const LIBRARY_SORT = {
  RECENT: 'recent',
  RATING_DESC: 'rating_desc',
  TITLE_ASC: 'title_asc',
} as const;

export type LibrarySort = (typeof LIBRARY_SORT)[keyof typeof LIBRARY_SORT];
