<script setup lang="ts">
import { AuthorCard, type Author } from '@/entities/author';
import type { BookDetails } from '@/entities/book';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  book: BookDetails;
  authors: Author[];
}>();

const coverFailed = ref(false);

const description = computed(
  () => props.book.description.trim() || 'Опис цієї книги наразі відсутній.'
);

watch(
  () => props.book.coverUrl,
  () => {
    coverFailed.value = false;
  }
);
</script>

<template>
  <article
    class="grid min-w-0 gap-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:p-6 lg:gap-10 lg:p-8"
  >
    <div class="min-w-0">
      <div
        class="mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 sm:max-w-none"
      >
        <img
          v-if="book.coverUrl && !coverFailed"
          :src="book.coverUrl"
          :alt="`Обкладинка: ${book.title}`"
          class="h-full w-full object-cover"
          @error="coverFailed = true"
        />
        <div
          v-else
          class="flex h-full w-full items-center justify-center text-6xl text-slate-400 dark:text-slate-600"
          role="img"
          :aria-label="`Обкладинка відсутня: ${book.title}`"
        >
          📖
        </div>
      </div>
    </div>

    <div class="min-w-0 space-y-6">
      <header class="space-y-3">
        <h1 class="break-words text-3xl font-bold text-slate-950 dark:text-slate-100 sm:text-4xl">
          {{ book.title }}
        </h1>

        <p v-if="book.firstPublishDate" class="text-sm text-slate-500 dark:text-slate-400">
          Перша публікація: {{ book.firstPublishDate }}
        </p>

        <div v-if="$slots.actions" class="pt-1">
          <slot name="actions" />
        </div>
      </header>

      <section v-if="book.subjects.length > 0" aria-labelledby="book-subjects-heading">
        <h2
          id="book-subjects-heading"
          class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Теми та жанри
        </h2>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="subject in book.subjects"
            :key="subject"
            class="max-w-full break-words rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-300"
          >
            {{ subject }}
          </li>
        </ul>
      </section>

      <section aria-labelledby="book-description-heading">
        <h2
          id="book-description-heading"
          class="mb-3 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          Опис
        </h2>
        <p
          class="whitespace-pre-line break-words text-base leading-7 text-slate-700 dark:text-slate-300"
        >
          {{ description }}
        </p>
      </section>

      <section aria-labelledby="book-authors-heading">
        <h2
          id="book-authors-heading"
          class="mb-3 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          Автори
        </h2>

        <div v-if="authors.length > 0" class="space-y-3">
          <AuthorCard v-for="author in authors" :key="author.id" :author="author" />
        </div>
        <p v-else class="text-sm text-slate-500 dark:text-slate-400">
          Інформація про авторів наразі відсутня.
        </p>
      </section>
    </div>
  </article>
</template>
