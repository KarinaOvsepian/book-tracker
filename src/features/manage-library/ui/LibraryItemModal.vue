<script setup lang="ts">
import { computed, watch } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import {
  READING_STATUS,
  REVIEW_LIMITS,
  useLibraryStore,
  type ReadingStatus,
} from '@/entities/library-item';
import { useSessionStore } from '@/entities/session';
import { BaseModal, TOAST_TYPE, useToastStore } from '@/shared';
import { libraryItemSchema, type LibraryItemFormValues } from '../model/libraryItemSchema';
import type { LibraryBookTarget } from '../model/types';

const props = defineProps<{
  open: boolean;
  book: LibraryBookTarget | null;
}>();

const emit = defineEmits<{
  close: [];
  saved: [];
  removed: [];
  'dirty-change': [dirty: boolean];
}>();

const libraryStore = useLibraryStore();
const sessionStore = useSessionStore();
const toastStore = useToastStore();

const STATUS_OPTIONS: Array<{ value: ReadingStatus; label: string }> = [
  { value: READING_STATUS.WANT_TO_READ, label: 'Хочу прочитати' },
  { value: READING_STATUS.READING, label: 'Читаю' },
  { value: READING_STATUS.COMPLETED, label: 'Прочитано' },
];

const RATING_VALUES = Array.from(
  { length: REVIEW_LIMITS.MAX_RATING - REVIEW_LIMITS.MIN_RATING + 1 },
  (_, index) => REVIEW_LIMITS.MIN_RATING + index
);

const DEFAULT_VALUES: LibraryItemFormValues = {
  status: READING_STATUS.WANT_TO_READ,
  rating: null,
  note: '',
};

const { handleSubmit, errors, defineField, resetForm, meta, setFieldValue } = useForm({
  validationSchema: toTypedSchema(libraryItemSchema),
  initialValues: { ...DEFAULT_VALUES },
});

const [status] = defineField('status');
const [rating] = defineField('rating');
const [note] = defineField('note');

const existingItem = computed(() =>
  sessionStore.isAuthenticated && props.book
    ? libraryStore.getItemByWorkId(props.book.workId)
    : undefined
);

const modalTitle = computed(() =>
  existingItem.value ? 'Редагувати запис у бібліотеці' : 'Додати до бібліотеки'
);

const noteLength = computed(() => (note.value ?? '').length);

function resetToDefault(): void {
  resetForm({ values: { ...DEFAULT_VALUES } });
  emit('dirty-change', false);
}

function requireAuth(): boolean {
  if (sessionStore.isAuthenticated) {
    return true;
  }

  toastStore.showToast('Увійдіть, щоб керувати бібліотекою', TOAST_TYPE.INFO);
  resetToDefault();
  emit('close');
  return false;
}

watch(
  () => meta.value.dirty,
  (isDirty) => {
    emit('dirty-change', isDirty);
  }
);

watch(
  [() => props.open, () => props.book, () => sessionStore.isAuthenticated],
  ([isOpen, currentBook, isAuthenticated]) => {
    if (isOpen && !isAuthenticated) {
      resetToDefault();
      emit('close');
      return;
    }

    if (!isOpen || !currentBook) {
      resetToDefault();
      return;
    }

    const saved = libraryStore.getItemByWorkId(currentBook.workId);
    resetForm({
      values: {
        status: saved?.status ?? READING_STATUS.WANT_TO_READ,
        rating: saved?.rating ?? null,
        note: saved?.note ?? '',
      },
    });
    emit('dirty-change', false);
  },
  { immediate: true }
);

const onSubmit = handleSubmit(async (values) => {
  if (!props.book || !requireAuth()) {
    return;
  }

  const isUpdate = Boolean(libraryStore.getItemByWorkId(props.book.workId));

  await libraryStore.upsertItem({
    workId: props.book.workId,
    title: props.book.title,
    authorName: props.book.authorName,
    coverUrl: props.book.coverUrl,
    status: values.status,
    rating: values.rating,
    note: values.note.trim(),
  });

  toastStore.showToast(
    isUpdate ? 'Запис у бібліотеці оновлено' : 'Книгу додано до бібліотеки',
    TOAST_TYPE.SUCCESS
  );

  resetForm({ values });
  emit('dirty-change', false);
  emit('saved');
  emit('close');
});

async function handleRemove(): Promise<void> {
  if (!existingItem.value || !requireAuth()) {
    return;
  }

  await libraryStore.removeItem(existingItem.value.id);
  toastStore.showToast('Книгу видалено з бібліотеки', TOAST_TYPE.INFO);
  resetToDefault();
  emit('removed');
  emit('close');
}

function handleClose(): void {
  if (libraryStore.isPending) {
    return;
  }
  resetToDefault();
  emit('close');
}
</script>

<template>
  <BaseModal :open="open && sessionStore.isAuthenticated" :title="modalTitle" @close="handleClose">
    <div v-if="book" class="space-y-5">
      <div
        class="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3"
      >
        <img
          v-if="book.coverUrl"
          :src="book.coverUrl"
          :alt="book.title"
          class="h-14 w-10 rounded-md object-cover shrink-0 bg-slate-200 dark:bg-slate-700"
        />
        <div
          v-else
          class="flex h-14 w-10 items-center justify-center rounded-md bg-indigo-100 dark:bg-indigo-950 text-xs font-bold text-indigo-600 dark:text-indigo-300 shrink-0"
        >
          BK
        </div>
        <div class="min-w-0">
          <p class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {{ book.title }}
          </p>
          <p class="truncate text-xs text-slate-500 dark:text-slate-400">
            {{ book.authorName }}
          </p>
        </div>
      </div>

      <form id="library-item-form" class="space-y-4" @submit.prevent="onSubmit">
        <div>
          <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Статус читання
          </label>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              v-for="option in STATUS_OPTIONS"
              :key="option.value"
              type="button"
              :disabled="libraryStore.isPending"
              class="rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors"
              :class="
                status === option.value
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              "
              @click="setFieldValue('status', option.value)"
            >
              {{ option.label }}
            </button>
          </div>
          <p v-if="errors.status" class="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {{ errors.status }}
          </p>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">
              Власна оцінка ({{ REVIEW_LIMITS.MIN_RATING }}–{{ REVIEW_LIMITS.MAX_RATING }})
              <span v-if="status === READING_STATUS.COMPLETED" class="text-rose-500">*</span>
            </label>
            <button
              v-if="rating !== null"
              type="button"
              :disabled="libraryStore.isPending"
              class="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 underline"
              @click="setFieldValue('rating', null)"
            >
              Без оцінки
            </button>
          </div>

          <div class="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            <button
              v-for="value in RATING_VALUES"
              :key="value"
              type="button"
              :disabled="libraryStore.isPending"
              class="rounded-lg border py-1.5 text-xs font-semibold transition-colors"
              :class="
                rating === value
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              "
              @click="setFieldValue('rating', value)"
            >
              {{ value }}
            </button>
          </div>
          <p v-if="errors.rating" class="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {{ errors.rating }}
          </p>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label
              for="library-item-note"
              class="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Нотатка або враження
            </label>
            <span
              class="text-xs"
              :class="
                noteLength > REVIEW_LIMITS.MAX_NOTE_LENGTH
                  ? 'text-rose-600 dark:text-rose-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400'
              "
            >
              {{ noteLength }} / {{ REVIEW_LIMITS.MAX_NOTE_LENGTH }}
            </span>
          </div>

          <textarea
            id="library-item-note"
            v-model="note"
            rows="3"
            :disabled="libraryStore.isPending"
            placeholder="Напишіть короткий відгук або нотатку про книгу..."
            class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none resize-none"
          />
          <p v-if="errors.note" class="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {{ errors.note }}
          </p>
        </div>
      </form>
    </div>

    <template #footer>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button
          v-if="existingItem"
          type="button"
          :disabled="libraryStore.isPending"
          class="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2 text-sm font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 disabled:opacity-50 transition-colors"
          @click="handleRemove"
        >
          Видалити
        </button>
        <div v-else />

        <div class="flex items-center gap-2 ml-auto">
          <button
            type="button"
            :disabled="libraryStore.isPending"
            class="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
            @click="handleClose"
          >
            Скасувати
          </button>

          <button
            type="submit"
            form="library-item-form"
            :disabled="libraryStore.isPending"
            class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 transition-colors"
          >
            <span
              v-if="libraryStore.isPending"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
            />
            <span>{{ libraryStore.isPending ? 'Збереження...' : 'Зберегти' }}</span>
          </button>
        </div>
      </div>
    </template>
  </BaseModal>
</template>
