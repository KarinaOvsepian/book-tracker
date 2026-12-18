<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useLibraryStore, type LibraryItem } from '@/entities/library-item';
import {
  LIBRARY_SORT,
  LIBRARY_STATUS_FILTER,
  LibraryFilterBar,
  type LibrarySort,
  type LibraryStatusFilter,
} from '@/features/filter-library';
import { LibraryItemModal, type LibraryBookTarget } from '@/features/manage-library';
import { APP_ROUTES, EmptyState } from '@/shared';
import LibraryItemCard from './LibraryItemCard.vue';

const emit = defineEmits<{
  'dirty-change': [dirty: boolean];
}>();

const libraryStore = useLibraryStore();

const statusFilter = ref<LibraryStatusFilter>(LIBRARY_STATUS_FILTER.ALL);
const searchQuery = ref('');
const sortBy = ref<LibrarySort>(LIBRARY_SORT.RECENT);

const isModalOpen = ref(false);
const selectedBook = ref<LibraryBookTarget | null>(null);

const filteredItems = computed<LibraryItem[]>(() => {
  const query = searchQuery.value.trim().toLowerCase();

  const matched = libraryStore.items.filter((item) => {
    if (statusFilter.value !== LIBRARY_STATUS_FILTER.ALL && item.status !== statusFilter.value) {
      return false;
    }

    if (query.length > 0) {
      const matchesTitle = item.title.toLowerCase().includes(query);
      const matchesAuthor = item.authorName.toLowerCase().includes(query);
      if (!matchesTitle && !matchesAuthor) {
        return false;
      }
    }

    return true;
  });

  return [...matched].sort((a, b) => {
    if (sortBy.value === LIBRARY_SORT.RATING_DESC) {
      const ratingDiff = (b.rating ?? -1) - (a.rating ?? -1);
      if (ratingDiff !== 0) {
        return ratingDiff;
      }
      return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
    }

    if (sortBy.value === LIBRARY_SORT.TITLE_ASC) {
      return a.title.localeCompare(b.title, 'uk');
    }

    return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
  });
});

function resetFilters(): void {
  statusFilter.value = LIBRARY_STATUS_FILTER.ALL;
  searchQuery.value = '';
  sortBy.value = LIBRARY_SORT.RECENT;
}

function openEditModal(item: LibraryItem): void {
  selectedBook.value = {
    workId: item.workId,
    title: item.title,
    authorName: item.authorName,
    coverUrl: item.coverUrl,
  };
  isModalOpen.value = true;
}

function closeModal(): void {
  isModalOpen.value = false;
  selectedBook.value = null;
  emit('dirty-change', false);
}

function handleDirtyChange(dirty: boolean): void {
  emit('dirty-change', dirty);
}
</script>

<template>
  <section class="space-y-5" aria-label="Полиця бібліотеки">
    <LibraryFilterBar
      v-if="libraryStore.totalCount > 0"
      v-model:status="statusFilter"
      v-model:search="searchQuery"
      v-model:sort="sortBy"
      :counts="libraryStore.countsByStatus"
      :total-count="libraryStore.totalCount"
      @reset="resetFilters"
    />

    <EmptyState
      v-if="libraryStore.totalCount === 0"
      title="Ваша бібліотека порожня"
      description="Знайдіть цікаву книгу в каталозі та додайте її на свою полицю."
    >
      <template #action>
        <RouterLink
          :to="APP_ROUTES.BOOKS"
          class="inline-flex h-10 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Перейти до каталогу
        </RouterLink>
      </template>
    </EmptyState>

    <EmptyState
      v-else-if="filteredItems.length === 0"
      title="За цими фільтрами нічого не знайдено"
      description="Спробуйте змінити пошуковий запит або скинути фільтри."
    >
      <template #action>
        <button
          type="button"
          class="inline-flex h-10 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          @click="resetFilters"
        >
          Скинути фільтри
        </button>
      </template>
    </EmptyState>

    <template v-else>
      <p class="text-sm text-slate-600 dark:text-slate-400" role="status">
        Показано книг:
        <span class="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
          {{ filteredItems.length }}
        </span>
        з
        <span class="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
          {{ libraryStore.totalCount }}
        </span>
      </p>

      <ul class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <li v-for="item in filteredItems" :key="item.id">
          <LibraryItemCard :item="item" class="h-full" @edit="openEditModal" />
        </li>
      </ul>
    </template>

    <LibraryItemModal
      :open="isModalOpen"
      :book="selectedBook"
      @close="closeModal"
      @dirty-change="handleDirtyChange"
    />
  </section>
</template>
