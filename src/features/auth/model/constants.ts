export const AUTH_VALIDATION = {
    NAME_MIN_LENGTH: 3,
    NAME_MAX_LENGTH: 40,
    PASSWORD_MIN_LENGTH: 6,
    PASSWORD_MAX_LENGTH: 64,
} as const;

export const AUTH_TIMING = {
    SUBMIT_DELAY_MS: 300,
} as const;

export const DEMO_CREDENTIALS = {
    NAME: 'Олена Коваленко',
    EMAIL: 'reader@booktracker.ua',
    PASSWORD: 'books2026',
} as const;