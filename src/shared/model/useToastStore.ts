import { ref } from 'vue';
import { defineStore } from 'pinia';
import { TOAST_TYPE, type ToastType } from '@/shared/config/constants';

export interface ToastItem {
    id: string;
    message: string;
    type: ToastType;
}

const DEFAULT_TOAST_DURATION_MS = 3500;

export const useToastStore = defineStore('toast', () => {
    const toasts = ref<ToastItem[]>([]);

    function removeToast(id: string) {
        toasts.value = toasts.value.filter((item) => item.id !== id);
    }

    function showToast(
        message: string,
        type: ToastType = TOAST_TYPE.INFO,
        durationMs: number = DEFAULT_TOAST_DURATION_MS
    ) {
        const id = crypto.randomUUID();
        toasts.value = [...toasts.value, { id, message, type }];

        window.setTimeout(() => {
            removeToast(id);
        }, durationMs);
    }

    return {
        toasts,
        showToast,
        removeToast,
    };
});