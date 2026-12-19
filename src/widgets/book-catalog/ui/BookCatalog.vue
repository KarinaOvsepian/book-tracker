<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

import { BookCard, BookCardSkeleton, type Book } from '@/entities/book';
import {
  LibraryActionButton,
  LibraryItemModal,
  type LibraryBookTarget,
} from '@/features/manage-library';
import { useBookPrefetch } from '@/features/prefetch-book';
import { BookSearchInput } from '@/features/search-books';
import { BookSortSelect } from '@/features/sort-books';
import { EmptyState, ErrorState, PAGINATION_CONFIG, ROUTE_NAMES } from '@/shared';

import { CATALOG_LOCALE, CATALOG_STATUS } from '../model/constants';
import { useBookCatalog } from '../model/useBookCatalog';
import CatalogPagination from './CatalogPagination.vue';

const router = useRouter();
const { prefetchBook } = useBookPrefetch();
const {
  searchText,
  sort,
  page,
  status,
  items,
  total,
  totalPages,
  setSort,
  setPage,
  resetFilters,
  retry,
} = useBookCatalog();

const isLibraryModalOpen = ref(false);
const selectedLibraryBook = ref<LibraryBookTarget | null>(null);

const isEmpty = computed(() => status.value === CATALOG_STATUS.SUCCESS && items.value.length === 0);
const isInvalidQuery = computed(() => status.value === CATALOG_STATUS.INVALID_QUERY);
const hasBooks = computed(() => status.value === CATALOG_STATUS.SUCCESS && items.value.length > 0);
const totalLabel = computed(() => total.value.toLocaleString(CATALOG_LOCALE));

function openBook(workId: string): void {
  void router.push({ name: ROUTE_NAMES.BOOK_DETAILS, params: { workId } });
}

function onBookIntent(workId: string): void {
  void prefetchBook(workId);
}

function openLibraryModal(book: Book): void {
  selectedLibraryBook.value = {
    workId: book.workId,
    title: book.title,
    authorName: book.authorNames.join(', ') || 'Автор невідомий',
    coverUrl: book.coverUrl ?? '',
  };
  isLibraryModalOpen.value = true;
}

function closeLibraryModal(): void {
  isLibraryModalOpen.value = false;
}

function changePage(nextPage: number): void {
  setPage(nextPage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <section class="space-y-5" aria-label="Каталог книг">
    <div
      class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="min-w-0 flex-1">
        <BookSearchInput v-model="searchText" />
      </div>
      <div class="sm:w-56">
        <BookSortSelect :model-value="sort" @update:model-value="setSort" />
      </div>
    </div>

    <p v-if="hasBooks" class="text-sm text-slate-600 dark:text-slate-400" role="status">
      Знайдено книг:
      <span class="font-semibold text-slate-900 dark:text-slate-100">{{ totalLabel }}</span>
    </p>

    <div v-if="status === CATALOG_STATUS.LOADING" aria-busy="true">
      <p class="sr-only" role="status">Завантаження книг…</p>
      <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <li v-for="n in PAGINATION_CONFIG.DEFAULT_LIMIT" :key="n">
          <BookCardSkeleton />
        </li>
      </ul>
    </div>

    <ErrorState
      v-else-if="status === CATALOG_STATUS.ERROR"
      title="Не вдалося завантажити книги"
      message="Перевірте з'єднання з інтернетом і спробуйте ще раз."
      @retry="retry"
    />

    <EmptyState
      v-else-if="isInvalidQuery"
      title="Уточніть пошуковий запит"
      description="Введіть щонайменше 3 символи або використайте більш конкретне слово."
    >
      <template #action>
        <button
          type="button"
          class="inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          @click="resetFilters"
        >
          Скинути фільтри
        </button>
      </template>
    </EmptyState>

    <EmptyState
      v-else-if="isEmpty"
      title="Нічого не знайдено"
      description="Спробуйте змінити запит або скинути фільтри."
    >
      <template #action>
        <button
          type="button"
          class="inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          @click="resetFilters"
        >
          Скинути фільтри
        </button>
      </template>
    </EmptyState>

    <template v-else>
      <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <li v-for="book in items" :key="book.workId" class="flex">
          <BookCard :book="book" class="w-full" @select="openBook" @intent="onBookIntent">
            <template #actions>
              <LibraryActionButton
                :work-id="book.workId"
                full-width
                @click="openLibraryModal(book)"
              />
            </template>
          </BookCard>
        </li>
      </ul>

      <CatalogPagination
        v-if="totalPages > 1"
        :page="page"
        :total-pages="totalPages"
        @change="changePage"
      />
    </template>

    <LibraryItemModal
      :open="isLibraryModalOpen"
      :book="selectedLibraryBook"
      @close="closeLibraryModal"
    />
  </section>
</template>
