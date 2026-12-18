<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Book } from '../model/types';

const props = defineProps<{
  book: Book;
}>();

const emit = defineEmits<{
  select: [workId: string];
  intent: [workId: string];
}>();

const coverFailed = ref(false);
watch(
  () => props.book.coverUrl,
  () => {
    coverFailed.value = false;
  }
);

const authorLabel = computed(() =>
  props.book.authorNames.length > 0 ? props.book.authorNames.join(', ') : 'Автор невідомий'
);
</script>

<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs transition hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-500"
    @mouseenter="emit('intent', book.workId)"
    @focusin="emit('intent', book.workId)"
  >
    <div class="aspect-[2/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        v-if="book.coverUrl && !coverFailed"
        :src="book.coverUrl"
        :alt="`Обкладинка: ${book.title}`"
        loading="lazy"
        class="h-full w-full object-cover"
        @error="coverFailed = true"
      />
      <div
        v-else
        class="flex h-full w-full items-center justify-center text-4xl text-slate-400 dark:text-slate-600"
        aria-hidden="true"
      >
        📖
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-1 p-3">
      <h3 class="text-sm font-bold text-slate-900 dark:text-slate-100">
        <button
          type="button"
          class="line-clamp-2 text-left focus:outline-none after:absolute after:inset-0"
          @click="emit('select', book.workId)"
        >
          {{ book.title }}
        </button>
      </h3>
      <p class="line-clamp-1 text-xs text-slate-600 dark:text-slate-400">{{ authorLabel }}</p>
      <p v-if="book.firstPublishYear" class="text-xs text-slate-500 dark:text-slate-500">
        {{ book.firstPublishYear }}
      </p>
    </div>

    <div
      v-if="$slots.actions"
      class="relative z-10 border-t border-slate-200 dark:border-slate-800 p-3"
    >
      <slot name="actions" />
    </div>
  </article>
</template>
