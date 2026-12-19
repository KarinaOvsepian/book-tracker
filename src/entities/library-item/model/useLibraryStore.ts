import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { STORAGE_KEYS } from '@/shared';
import { READING_STATUS } from './constants';
import type { LibraryItem, ReadingStatus, UpsertLibraryItemPayload } from './types';

const MUTATION_DELAY_MS = 300;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export const useLibraryStore = defineStore(
  'library',
  () => {
    const items = ref<LibraryItem[]>([]);
    const isPending = ref(false);

    const totalCount = computed(() => items.value.length);

    const countsByStatus = computed<Record<ReadingStatus, number>>(() => {
      const counts: Record<ReadingStatus, number> = {
        [READING_STATUS.WANT_TO_READ]: 0,
        [READING_STATUS.READING]: 0,
        [READING_STATUS.COMPLETED]: 0,
      };

      for (const item of items.value) {
        counts[item.status] += 1;
      }

      return counts;
    });

    const averageRating = computed<number | null>(() => {
      const ratedItems = items.value.filter(
        (item): item is LibraryItem & { rating: number } => item.rating !== null
      );

      if (ratedItems.length === 0) {
        return null;
      }

      const sum = ratedItems.reduce((acc, item) => acc + item.rating, 0);
      return Math.round((sum / ratedItems.length) * 10) / 10;
    });

    function getItemByWorkId(workId: string): LibraryItem | undefined {
      return items.value.find((item) => item.workId === workId);
    }

    async function upsertItem(payload: UpsertLibraryItemPayload): Promise<LibraryItem> {
      isPending.value = true;

      try {
        await delay(MUTATION_DELAY_MS);

        const now = new Date().toISOString();
        const existingIndex = items.value.findIndex((item) => item.workId === payload.workId);
        const existingItem = existingIndex !== -1 ? items.value[existingIndex] : undefined;

        if (existingItem) {
          const updatedItem: LibraryItem = {
            ...existingItem,
            ...payload,
            updatedAt: now,
          };

          const nextItems = [...items.value];
          nextItems[existingIndex] = updatedItem;
          items.value = nextItems;

          return updatedItem;
        }

        const newItem: LibraryItem = {
          id: crypto.randomUUID(),
          workId: payload.workId,
          title: payload.title,
          authorName: payload.authorName,
          coverUrl: payload.coverUrl,
          status: payload.status,
          rating: payload.rating,
          note: payload.note,
          updatedAt: now,
        };

        items.value = [newItem, ...items.value];

        return newItem;
      } finally {
        isPending.value = false;
      }
    }

    async function removeItem(id: string): Promise<void> {
      isPending.value = true;

      try {
        await delay(MUTATION_DELAY_MS);
        items.value = items.value.filter((item) => item.id !== id);
      } finally {
        isPending.value = false;
      }
    }

    return {
      items,
      isPending,
      totalCount,
      countsByStatus,
      averageRating,
      getItemByWorkId,
      upsertItem,
      removeItem,
    };
  },
  {
    persist: {
      key: STORAGE_KEYS.LIBRARY,
      pick: ['items'],
      afterHydrate: ({ store }) => {
        if (!Array.isArray(store.$state.items)) {
          store.$patch((state) => {
            state.items = [];
          });
        }
      },
    },
  }
);
