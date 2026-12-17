import { APP_ROUTES } from '../config/routes';

export function resolveSafeRedirect(
    rawTarget: unknown,
    fallback: string = APP_ROUTES.LIBRARY
): string {
    if (typeof rawTarget !== 'string') {
        return fallback;
    }

    const target = rawTarget.trim();

    const isInternalPath =
        target.startsWith('/') && !target.startsWith('//') && !target.includes('\\');

    const isLoginRoute =
        target === APP_ROUTES.LOGIN ||
        target.startsWith(`${APP_ROUTES.LOGIN}?`) ||
        target.startsWith(`${APP_ROUTES.LOGIN}/`);

    if (!isInternalPath || isLoginRoute) {
        return fallback;
    }

    return target;
}