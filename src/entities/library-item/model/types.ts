import type { READING_STATUS } from './constants';

export type ReadingStatus = (typeof READING_STATUS)[keyof typeof READING_STATUS];

export interface LibraryItem {
  id: string;
  workId: string;
  title: string;
  authorName: string;
  coverUrl: string;
  status: ReadingStatus;
  rating: number | null;
  note: string;
  updatedAt: string;
}

export type UpsertLibraryItemPayload = Omit<LibraryItem, 'id' | 'updatedAt'>;
