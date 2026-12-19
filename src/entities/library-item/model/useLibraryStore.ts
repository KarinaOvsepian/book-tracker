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

function normalizeUserKey(userKey: string | null): string | null {
  const normalized = userKey?.trim().toLowerCase() ?? '';
  return normalized.length > 0 ? normalized : null;
}

function getBucket(map: Record<string, LibraryItem[]>, userKey: string): LibraryItem[] {
  return Object.prototype.hasOwnProperty.call(map, userKey) ? (map[userKey] ?? []) : [];
}

function isItemsByUserRecord(value: unknown): value is Record<string, LibraryItem[]> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((bucket) => Array.isArray(bucket));
}

export const useLibraryStore = defineStore(
  'library',
  () => {
    const itemsByUser = ref<Record<string, LibraryItem[]>>({});
    const activeUserKey = ref<string | null>(null);
    const isPending = ref(false);

    const items = computed<LibraryItem[]>(() => {
      if (!activeUserKey.value) {
        return [];
      }

      return getBucket(itemsByUser.value, activeUserKey.value);
    });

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

    function setActiveUser(userKey: string | null): void {
      activeUserKey.value = normalizeUserKey(userKey);
    }

    function getItemByWorkId(workId: string): LibraryItem | undefined {
      return items.value.find((item) => item.workId === workId);
    }

    async function upsertItem(payload: UpsertLibraryItemPayload): Promise<LibraryItem> {
      const userKey = activeUserKey.value;
      if (!userKey) {
        throw new Error('Cannot save library item without an active user session');
      }

      isPending.value = true;

      try {
        await delay(MUTATION_DELAY_MS);

        const userItems = getBucket(itemsByUser.value, userKey);
        const now = new Date().toISOString();
        const existingIndex = userItems.findIndex((item) => item.workId === payload.workId);
        const existingItem = existingIndex !== -1 ? userItems[existingIndex] : undefined;

        if (existingItem) {
          const updatedItem: LibraryItem = {
            ...existingItem,
            ...payload,
            updatedAt: now,
          };

          const nextItems = [...userItems];
          nextItems[existingIndex] = updatedItem;
          itemsByUser.value = {
            ...itemsByUser.value,
            [userKey]: nextItems,
          };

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

        itemsByUser.value = {
          ...itemsByUser.value,
          [userKey]: [newItem, ...userItems],
        };

        return newItem;
      } finally {
        isPending.value = false;
      }
    }

    async function removeItem(id: string): Promise<void> {
      const userKey = activeUserKey.value;
      if (!userKey) {
        return;
      }

      isPending.value = true;

      try {
        await delay(MUTATION_DELAY_MS);

        if (!Object.prototype.hasOwnProperty.call(itemsByUser.value, userKey)) {
          return;
        }

        const userItems = getBucket(itemsByUser.value, userKey);
        itemsByUser.value = {
          ...itemsByUser.value,
          [userKey]: userItems.filter((item) => item.id !== id),
        };
      } finally {
        isPending.value = false;
      }
    }

    return {
      itemsByUser,
      items,
      isPending,
      totalCount,
      countsByStatus,
      averageRating,
      setActiveUser,
      getItemByWorkId,
      upsertItem,
      removeItem,
    };
  },
  {
    persist: {
      key: STORAGE_KEYS.LIBRARY,
      pick: ['itemsByUser'],
      afterHydrate: ({ store }) => {
        if (!isItemsByUserRecord(store.$state.itemsByUser)) {
          store.$patch((state) => {
            state.itemsByUser = {};
          });
        }
      },
    },
  }
);
