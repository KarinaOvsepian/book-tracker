<script setup lang="ts">
import { computed } from 'vue';
import { READING_STATUS } from '../model/constants';
import type { ReadingStatus } from '../model/types';

const props = defineProps<{
  status: ReadingStatus;
}>();

const STATUS_LABELS: Record<ReadingStatus, string> = {
  [READING_STATUS.WANT_TO_READ]: 'Хочу прочитати',
  [READING_STATUS.READING]: 'Читаю',
  [READING_STATUS.COMPLETED]: 'Прочитано',
};

const STATUS_STYLES: Record<ReadingStatus, string> = {
  [READING_STATUS.WANT_TO_READ]:
    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  [READING_STATUS.READING]: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  [READING_STATUS.COMPLETED]:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
};

const label = computed(() => STATUS_LABELS[props.status]);
const badgeClasses = computed(() => STATUS_STYLES[props.status]);
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
    :class="badgeClasses"
  >
    {{ label }}
  </span>
</template>
