<script setup lang="ts">
import { computed } from 'vue';

import { PAGINATION_CONFIG } from '@/shared';

const props = defineProps<{
  page: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  change: [page: number];
}>();

const hasPrevious = computed(() => props.page > PAGINATION_CONFIG.DEFAULT_PAGE);
const hasNext = computed(() => props.page < props.totalPages);

function goPrevious(): void {
  emit('change', Math.min(props.page - 1, props.totalPages));
}

function goNext(): void {
  emit('change', props.page + 1);
}
</script>

<template>
  <nav class="flex items-center justify-between gap-3" aria-label="Сторінки каталогу">
    <button
      type="button"
      :disabled="!hasPrevious"
      class="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none enabled:hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:enabled:hover:bg-slate-800"
      @click="goPrevious"
    >
      <svg
        aria-hidden="true"
        class="h-4 w-4"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m12 5-5 5 5 5" />
      </svg>
      <span class="sr-only sm:not-sr-only">Попередня</span>
    </button>

    <p
      class="flex items-baseline gap-1 text-sm text-slate-600 tabular-nums dark:text-slate-400"
      aria-live="polite"
    >
      <span class="sr-only sm:not-sr-only">Сторінка</span>
      <span class="font-semibold text-slate-900 dark:text-slate-100">{{ props.page }}</span>
      з {{ props.totalPages }}
    </p>

    <button
      type="button"
      :disabled="!hasNext"
      class="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none enabled:hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:enabled:hover:bg-slate-800"
      @click="goNext"
    >
      <span class="sr-only sm:not-sr-only">Наступна</span>
      <svg
        aria-hidden="true"
        class="h-4 w-4"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m8 5 5 5-5 5" />
      </svg>
    </button>
  </nav>
</template>
