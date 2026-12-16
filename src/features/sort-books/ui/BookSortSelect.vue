<script setup lang="ts">
import { useId } from 'vue';

import type { BookSort } from '@/entities/book';

import { SORT_OPTIONS } from '../model/sortOptions';

const props = defineProps<{
  modelValue: BookSort;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: BookSort];
}>();

const selectId = useId();

function onChange(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement)) {
    return;
  }

  const option = SORT_OPTIONS.find((item) => item.value === target.value);
  if (option) {
    emit('update:modelValue', option.value);
  }
}
</script>

<template>
  <div class="relative w-full">
    <label :for="selectId" class="sr-only">Сортування</label>

    <select
      :id="selectId"
      :value="props.modelValue"
      class="h-11 w-full appearance-none rounded-xl border border-slate-300 bg-white pr-10 pl-3 text-base text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:scheme-dark"
      @change="onChange"
    >
      <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <svg
      aria-hidden="true"
      class="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m5 8 5 5 5-5" />
    </svg>
  </div>
</template>
