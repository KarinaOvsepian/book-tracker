import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { STORAGE_KEYS } from '@/shared';
import type { CreateSessionPayload, UserSession } from './types';

function buildAvatarInitials(fullName: string): string {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) {
        return 'U';
    }

    return parts
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');
}

export const useSessionStore = defineStore(
    'session',
    () => {
        const user = ref<UserSession | null>(null);

        const isAuthenticated = computed<boolean>(() => user.value !== null);

        function setSession(payload: CreateSessionPayload): UserSession {
            const normalizedName = payload.name.trim();
            const normalizedEmail = payload.email.trim();

            const session: UserSession = {
                id: crypto.randomUUID(),
                name: normalizedName,
                email: normalizedEmail,
                avatarInitials: buildAvatarInitials(normalizedName),
                loggedInAt: new Date().toISOString(),
            };

            user.value = session;
            return session;
        }

        function clearSession(): void {
            user.value = null;
        }

        return {
            user,
            isAuthenticated,
            setSession,
            clearSession,
        };
    },
    {
        persist: {
            key: STORAGE_KEYS.SESSION,
        },
    }
);