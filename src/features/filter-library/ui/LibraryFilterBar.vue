<script setup lang="ts">
import { computed } from 'vue';
import { READING_STATUS, type ReadingStatus } from '@/entities/library-item';
import {
  LIBRARY_SORT,
  LIBRARY_STATUS_FILTER,
  type LibrarySort,
  type LibraryStatusFilter,
} from '../model/constants';

const props = defineProps<{
  status: LibraryStatusFilter;
  search: string;
  sort: LibrarySort;
  counts?: Record<ReadingStatus, number>;
  totalCount?: number;
}>();

const emit = defineEmits<{
  'update:status': [value: LibraryStatusFilter];
  'update:search': [value: string];
  'update:sort': [value: LibrarySort];
  reset: [];
}>();

const STATUS_OPTIONS: Array<{ value: LibraryStatusFilter; label: string }> = [
  { value: LIBRARY_STATUS_FILTER.ALL, label: 'Усі' },
  { value: LIBRARY_STATUS_FILTER.WANT_TO_READ, label: 'Хочу прочитати' },
  { value: LIBRARY_STATUS_FILTER.READING, label: 'Читаю' },
  { value: LIBRARY_STATUS_FILTER.COMPLETED, label: 'Прочитано' },
];

const SORT_OPTIONS: Array<{ value: LibrarySort; label: string }> = [
  { value: LIBRARY_SORT.RECENT, label: 'Нещодавно оновлені' },
  { value: LIBRARY_SORT.RATING_DESC, label: 'За оцінкою (вища)' },
  { value: LIBRARY_SORT.TITLE_ASC, label: 'За назвою (А–Я)' },
];

const hasActiveFilters = computed(
  () =>
    props.status !== LIBRARY_STATUS_FILTER.ALL ||
    props.search.trim().length > 0 ||
    props.sort !== LIBRARY_SORT.RECENT
);

function getTabCount(filter: LibraryStatusFilter): number | undefined {
  if (filter === LIBRARY_STATUS_FILTER.ALL) {
    return props.totalCount;
  }

  if (!props.counts) {
    return undefined;
  }

  if (filter === LIBRARY_STATUS_FILTER.WANT_TO_READ) {
    return props.counts[READING_STATUS.WANT_TO_READ];
  }

  if (filter === LIBRARY_STATUS_FILTER.READING) {
    return props.counts[READING_STATUS.READING];
  }

  return props.counts[READING_STATUS.COMPLETED];
}

function handleSearchInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  emit('update:search', target.value);
}

function handleSortChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  emit('update:sort', target.value as LibrarySort);
}
</script>

<template>
  <div
    class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4"
  >
    <div class="flex flex-wrap items-center gap-2">
      <button
        v-for="option in STATUS_OPTIONS"
        :key="option.value"
        type="button"
        class="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors"
        :class="
          status === option.value
            ? 'bg-indigo-600 text-white'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        "
        @click="emit('update:status', option.value)"
      >
        <span>{{ option.label }}</span>
        <span
          v-if="getTabCount(option.value) !== undefined"
          class="rounded-full px-1.5 py-0.5 text-xs"
          :class="
            status === option.value
              ? 'bg-white/20 text-white'
              : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          "
        >
          {{ getTabCount(option.value) }}
        </span>
      </button>
    </div>

    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <input
          :value="search"
          type="search"
          placeholder="Пошук у бібліотеці за назвою або автором..."
          class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
          @input="handleSearchInput"
        />
      </div>

      <div class="flex items-center gap-2">
        <select
          :value="sort"
          aria-label="Сортування бібліотеки"
          class="min-w-0 flex-1 sm:w-52 sm:flex-none rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none"
          @change="handleSortChange"
        >
          <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>

        <button
          v-if="hasActiveFilters"
          type="button"
          class="shrink-0 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition-colors"
          @click="emit('reset')"
        >
          Скинути
        </button>
      </div>
    </div>
  </div>
</template>
