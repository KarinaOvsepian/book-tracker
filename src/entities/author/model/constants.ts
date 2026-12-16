import { API_CONFIG } from '@/shared';

export const AUTHOR_CONFIG = {
  PHOTO_SIZE: 'M',
  PHOTO_FALLBACK_URL: '/author-placeholder.svg',
  COVERS_BASE_URL: API_CONFIG.OPEN_LIBRARY_COVERS_URL,
} as const;

export const AUTHOR_ENDPOINTS = {
  AUTHORS: '/authors',
} as const;
