import type { BookSort } from './constants';

export interface Book {
  workId: string;
  title: string;
  authorNames: string[];
  authorIds: string[];
  firstPublishYear: number | null;
  coverUrl: string | null;
}

export interface BookDetails {
  workId: string;
  title: string;
  description: string;
  subjects: string[];
  authorIds: string[];
  firstPublishDate: string | null;
  coverUrl: string | null;
}

export interface BookSearchResult {
  items: Book[];
  total: number;
  page: number;
  totalPages: number;
}

export interface SearchBooksParams {
  query: string;
  page?: number;
  limit?: number;
  sort?: BookSort;
  signal?: AbortSignal;
}
