<script setup lang="ts">
import { computed } from 'vue';
import { ReadingStatusBadge, useLibraryStore } from '@/entities/library-item';

const props = defineProps<{
  workId: string;
}>();

const emit = defineEmits<{
  click: [];
}>();

const libraryStore = useLibraryStore();

const existingItem = computed(() => libraryStore.getItemByWorkId(props.workId));
</script>

<template>
  <div v-if="existingItem" class="inline-flex flex-wrap items-center gap-2">
    <ReadingStatusBadge :status="existingItem.status" />
    <button
      type="button"
      class="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
      @click.stop="emit('click')"
    >
      Редагувати
    </button>
  </div>

  <button
    v-else
    type="button"
    class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
    @click.stop="emit('click')"
  >
    Додати до бібліотеки
  </button>
</template>
