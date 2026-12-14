export const API_CONFIG = {
    OPEN_LIBRARY_BASE_URL: 'https://openlibrary.org',
    OPEN_LIBRARY_COVERS_URL: 'https://covers.openlibrary.org',
    DEFAULT_TIMEOUT_MS: 15000,
} as const;

export const STORAGE_KEYS = {
    THEME: 'book_tracker_theme',
    SESSION: 'book_tracker_session',
    LIBRARY: 'book_tracker_library',
} as const;

export const THEME = {
    LIGHT: 'light',
    DARK: 'dark',
} as const;

export type Theme = (typeof THEME)[keyof typeof THEME];

export const TOAST_TYPE = {
    SUCCESS: 'success',
    INFO: 'info',
    WARNING: 'warning',
    ERROR: 'error',
} as const;

export type ToastType = (typeof TOAST_TYPE)[keyof typeof TOAST_TYPE];

export const PAGINATION_CONFIG = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 12,
} as const;