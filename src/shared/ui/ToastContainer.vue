<script setup lang="ts">
import { TOAST_TYPE, type ToastType } from '@/shared/config/constants';
import { useToastStore } from '@/shared/model/useToastStore';

const toastStore = useToastStore();

const TONE_CLASSES: Record<ToastType, string> = {
  [TOAST_TYPE.SUCCESS]:
      'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-100',
  [TOAST_TYPE.INFO]:
      'border-indigo-200 bg-indigo-50 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/90 dark:text-indigo-100',
  [TOAST_TYPE.WARNING]:
      'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/90 dark:text-amber-100',
  [TOAST_TYPE.ERROR]:
      'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/90 dark:text-rose-100',
};
</script>

<template>
  <div
      aria-live="polite"
      class="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
  >
    <TransitionGroup
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
      <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          role="status"
          :class="[
          'pointer-events-auto flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-xs',
          TONE_CLASSES[toast.type],
        ]"
      >
        <span>{{ toast.message }}</span>
        <button
            type="button"
            aria-label="Закрити сповіщення"
            class="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            @click="toastStore.removeToast(toast.id)"
        >
          ✕
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>