<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ReadingStatusBadge, useLibraryStore } from '@/entities/library-item';
import { useSessionStore } from '@/entities/session';
import { APP_ROUTES, TOAST_TYPE, useToastStore } from '@/shared';

const props = defineProps<{
  workId: string;
  fullWidth?: boolean;
}>();

const emit = defineEmits<{
  click: [];
}>();

const route = useRoute();
const router = useRouter();
const libraryStore = useLibraryStore();
const sessionStore = useSessionStore();
const toastStore = useToastStore();

const existingItem = computed(() =>
  sessionStore.isAuthenticated ? libraryStore.getItemByWorkId(props.workId) : undefined
);

function handleClick(): void {
  if (!sessionStore.isAuthenticated) {
    toastStore.showToast('Увійдіть, щоб додавати книги до бібліотеки', TOAST_TYPE.INFO);
    void router.push({
      path: APP_ROUTES.LOGIN,
      query: { redirect: route.fullPath },
    });
    return;
  }

  emit('click');
}
</script>

<template>
  <div
    v-if="existingItem"
    :class="[
      'items-center gap-2',
      fullWidth ? 'flex w-full flex-wrap justify-between' : 'inline-flex flex-wrap',
    ]"
  >
    <ReadingStatusBadge :status="existingItem.status" />
    <button
      type="button"
      class="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
      @click.stop="handleClick"
    >
      Редагувати
    </button>
  </div>

  <button
    v-else
    type="button"
    :class="[
      'items-center justify-center rounded-xl bg-indigo-600 text-center font-semibold text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors',
      fullWidth
        ? 'flex w-full px-3 py-2 text-xs sm:px-4 sm:text-sm'
        : 'inline-flex px-4 py-2 text-sm',
    ]"
    @click.stop="handleClick"
  >
    Додати до бібліотеки
  </button>
</template>
