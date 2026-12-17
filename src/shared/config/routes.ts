export const APP_NAME = 'Book Tracker' as const;

export const APP_ROUTES = {
    HOME: '/',
    BOOKS: '/books',
    BOOK_DETAILS: '/books/:workId',
    LIBRARY: '/library',
    PROFILE: '/profile',
    LOGIN: '/login',
} as const;

export type AppRoutePath = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];

export const ROUTE_NAMES = {
    CATALOG: 'catalog',
    BOOK_DETAILS: 'book-details',
    LIBRARY: 'library',
    PROFILE: 'profile',
    LOGIN: 'login',
    NOT_FOUND: 'not-found',
} as const;

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES];