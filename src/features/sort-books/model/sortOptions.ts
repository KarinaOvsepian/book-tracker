import { BOOK_SORT } from '@/entities/book';
import type { BookSort } from '@/entities/book';

export interface SortOption {
  value: BookSort;
  label: string;
}

export const SORT_OPTIONS: readonly SortOption[] = [
  { value: BOOK_SORT.RELEVANCE, label: 'За релевантністю' },
  { value: BOOK_SORT.NEWEST, label: 'Спочатку новіші' },
  { value: BOOK_SORT.OLDEST, label: 'Спочатку старіші' },
  { value: BOOK_SORT.TITLE, label: 'За назвою' },
];
