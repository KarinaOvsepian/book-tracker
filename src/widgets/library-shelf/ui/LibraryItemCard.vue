<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import type { LibraryItem } from '@/entities/library-item';
import { LibraryActionButton } from '@/features/manage-library';
import { APP_ROUTES } from '@/shared';

const props = defineProps<{
  item: LibraryItem;
}>();

const emit = defineEmits<{
  edit: [item: LibraryItem];
}>();

const coverFailed = ref(false);

const bookRoute = computed(() => `${APP_ROUTES.BOOKS}/${encodeURIComponent(props.item.workId)}`);
const authorLabel = computed(() => props.item.authorName.trim() || 'Автор невідомий');
const notePreview = computed(() => props.item.note.trim());

const formattedUpdatedAt = computed(() => {
  const date = new Date(props.item.updatedAt);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
});

watch(
  () => props.item.coverUrl,
  () => {
    coverFailed.value = false;
  }
);
</script>

<template>
  <article
    class="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="flex gap-4">
      <RouterLink
        :to="bookRoute"
        :aria-label="`Відкрити «${item.title}»`"
        class="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:w-24 dark:bg-slate-800"
      >
        <img
          v-if="item.coverUrl && !coverFailed"
          :src="item.coverUrl"
          :alt="`Обкладинка: ${item.title}`"
          loading="lazy"
          class="h-full w-full object-cover"
          @error="coverFailed = true"
        />
        <div
          v-else
          class="flex h-full w-full items-center justify-center text-2xl text-slate-400 dark:text-slate-600"
          aria-hidden="true"
        >
          📖
        </div>
      </RouterLink>

      <div class="flex min-w-0 flex-1 flex-col gap-1.5">
        <RouterLink
          :to="bookRoute"
          class="line-clamp-2 text-sm font-bold text-slate-900 transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded sm:text-base dark:text-slate-100 dark:hover:text-indigo-400"
        >
          {{ item.title }}
        </RouterLink>

        <p class="truncate text-xs text-slate-600 sm:text-sm dark:text-slate-400">
          {{ authorLabel }}
        </p>

        <div class="flex flex-wrap items-center gap-2 pt-0.5">
          <span
            v-if="item.rating !== null"
            class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 tabular-nums dark:bg-amber-900/40 dark:text-amber-300"
          >
            <span aria-hidden="true">★</span>
            <span>{{ item.rating }} / 10</span>
          </span>

          <span v-if="formattedUpdatedAt" class="text-xs text-slate-500 dark:text-slate-400">
            Оновлено {{ formattedUpdatedAt }}
          </span>
        </div>

        <p
          v-if="notePreview"
          class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
        >
          {{ notePreview }}
        </p>
      </div>
    </div>

    <div
      class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800"
    >
      <LibraryActionButton :work-id="item.workId" @click="emit('edit', item)" />

      <RouterLink
        :to="bookRoute"
        class="text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700 hover:underline dark:text-indigo-400 dark:hover:text-indigo-300"
      >
        Деталі книги
      </RouterLink>
    </div>
  </article>
</template>
