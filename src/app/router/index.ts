import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { pinia } from '@/app/providers/pinia';
import { useSessionStore } from '@/entities/session';
import { APP_NAME, APP_ROUTES, ROUTE_NAMES, resolveSafeRedirect } from '@/shared';

const routes: RouteRecordRaw[] = [
    {
        path: APP_ROUTES.HOME,
        redirect: { name: ROUTE_NAMES.CATALOG },
    },
    {
        path: APP_ROUTES.BOOKS,
        name: ROUTE_NAMES.CATALOG,
        component: () => import('./RoutePlaceholder.vue'),
        props: {
            title: 'Каталог книг',
            description: 'Сюди буде підключено сторінку CatalogPage після злиття гілки feature/page-catalog.',
        },
        meta: {
            title: 'Каталог книг',
        },
    },
    {
        path: APP_ROUTES.BOOK_DETAILS,
        name: ROUTE_NAMES.BOOK_DETAILS,
        component: () => import('./RoutePlaceholder.vue'),
        props: {
            title: 'Деталі книги',
            showWorkId: true,
            description:
                'Сюди буде підключено сторінку BookDetailsPage після злиття гілки feature/page-book-details.',
        },
        meta: {
            title: 'Деталі книги',
        },
    },
    {
        path: APP_ROUTES.LIBRARY,
        name: ROUTE_NAMES.LIBRARY,
        component: () => import('./RoutePlaceholder.vue'),
        props: {
            title: 'Моя бібліотека',
            description:
                'Захищений маршрут доступний! Сюди буде підключено LibraryPage після злиття гілки feature/page-library-profile.',
        },
        meta: {
            title: 'Моя бібліотека',
            requiresAuth: true,
        },
    },
    {
        path: APP_ROUTES.PROFILE,
        name: ROUTE_NAMES.PROFILE,
        component: () => import('./RoutePlaceholder.vue'),
        props: {
            title: 'Профіль читача',
            description:
                'Захищений маршрут доступний! Сюди буде підключено ProfilePage після злиття гілки feature/page-library-profile.',
        },
        meta: {
            title: 'Профіль читача',
            requiresAuth: true,
        },
    },
    {
        path: APP_ROUTES.LOGIN,
        name: ROUTE_NAMES.LOGIN,
        component: () => import('@/pages/login').then((module) => module.LoginPage),
        meta: {
            title: 'Вхід',
            guestOnly: true,
        },
    },
    {
        path: '/:pathMatch(.*)*',
        name: ROUTE_NAMES.NOT_FOUND,
        component: () => import('@/pages/not-found').then((module) => module.NotFoundPage),
        meta: {
            title: 'Сторінку не знайдено',
        },
    },
];

export const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }

        if (to.path === from.path) {
            return false;
        }

        return { top: 0 };
    },
});

router.beforeEach((to) => {
    const sessionStore = useSessionStore(pinia);

    if (to.meta.requiresAuth && !sessionStore.isAuthenticated) {
        return {
            path: APP_ROUTES.LOGIN,
            query: { redirect: to.fullPath },
            replace: true,
        };
    }

    if (to.meta.guestOnly && sessionStore.isAuthenticated) {
        const target = resolveSafeRedirect(to.query.redirect, APP_ROUTES.LIBRARY);
        return { path: target, replace: true };
    }

    return true;
});

router.afterEach((to) => {
    document.title = to.meta.title ? `${to.meta.title} — ${APP_NAME}` : APP_NAME;
});