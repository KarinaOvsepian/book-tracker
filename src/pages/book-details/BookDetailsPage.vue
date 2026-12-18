<script setup lang="ts">
import { EmptyState, ErrorState } from '@/shared';
import {
  LibraryActionButton,
  LibraryItemModal,
  type LibraryBookTarget,
} from '@/features/manage-library';
import { BOOK_DETAILS_ERROR, BookDetailsView, useBookDetails } from '@/widgets/book-details-view';
import { computed, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';

const ROUTES = {
  BOOKS: '/books',
} as const;

const route = useRoute();
const router = useRouter();

const workId = computed(() => {
  const value = route.params.workId;
  return typeof value === 'string' ? value : '';
});

const { book, authors, isLoading, error, retry } = useBookDetails(workId);
const isLibraryModalOpen = ref(false);

const libraryBookTarget = computed<LibraryBookTarget | null>(() => {
  if (!book.value) {
    return null;
  }

  return {
    workId: book.value.workId,
    title: book.value.title,
    authorName: authors.value.map((author) => author.name).join(', ') || 'Автор невідомий',
    coverUrl: book.value.coverUrl ?? '',
  };
});

function openLibraryModal(): void {
  isLibraryModalOpen.value = true;
}

function closeLibraryModal(): void {
  isLibraryModalOpen.value = false;
}

function getBackPath(): string | null {
  const state: unknown = window.history.state;

  if (typeof state !== 'object' || state === null || !('back' in state)) {
    return null;
  }

  return typeof state.back === 'string' ? state.back : null;
}

function isCatalogPath(path: string): boolean {
  const pathname = path.split('?')[0];
  return pathname === ROUTES.BOOKS;
}

function goBack(): void {
  const backPath = getBackPath();

  if (backPath && isCatalogPath(backPath)) {
    router.back();
    return;
  }

  void router.push(ROUTES.BOOKS);
}
</script>

<template>
  <section class="min-w-0 space-y-6">
    <button
      type="button"
      class="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      @click="goBack"
    >
      Назад до каталогу
    </button>

    <div
      v-if="isLoading"
      role="status"
      aria-label="Завантаження інформації про книгу"
      class="grid min-w-0 animate-pulse gap-6 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:p-6 lg:gap-10 lg:p-8"
    >
      <div
        class="mx-auto aspect-[2/3] w-full max-w-sm rounded-2xl bg-slate-200 dark:bg-slate-800 sm:max-w-none"
      />
      <div class="min-w-0 space-y-5">
        <div class="h-10 w-4/5 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div class="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
        <div class="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
        <div class="space-y-2 pt-3">
          <div class="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div class="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div class="h-3 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>

    <EmptyState
      v-else-if="error === BOOK_DETAILS_ERROR.NOT_FOUND"
      title="Книгу не знайдено"
      description="Перевірте адресу або поверніться до каталогу книг."
    >
      <template #action>
        <RouterLink
          :to="ROUTES.BOOKS"
          class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Перейти до каталогу
        </RouterLink>
      </template>
    </EmptyState>

    <ErrorState
      v-else-if="error === BOOK_DETAILS_ERROR.NETWORK"
      message="Не вдалося завантажити інформацію про книгу. Перевірте мережу та спробуйте ще раз."
      @retry="retry"
    />

    <BookDetailsView v-else-if="book" :book="book" :authors="authors">
      <template #actions>
        <LibraryActionButton :work-id="book.workId" @click="openLibraryModal" />
        <LibraryItemModal
          :open="isLibraryModalOpen"
          :book="libraryBookTarget"
          @close="closeLibraryModal"
        />
      </template>
    </BookDetailsView>
  </section>
</template>
