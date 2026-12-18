<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import { BaseModal } from '@/shared';
import { LibraryShelf } from '@/widgets/library-shelf';

const isFormDirty = ref(false);
const isLeaveConfirmOpen = ref(false);

let resolveLeavePromise: ((allowLeave: boolean) => void) | null = null;

function handleDirtyChange(dirty: boolean): void {
  isFormDirty.value = dirty;
}

function settleLeaveDecision(allowLeave: boolean): void {
  isLeaveConfirmOpen.value = false;

  const resolve = resolveLeavePromise;
  resolveLeavePromise = null;
  resolve?.(allowLeave);
}

onBeforeRouteLeave(() => {
  if (!isFormDirty.value) {
    return true;
  }

  if (resolveLeavePromise) {
    resolveLeavePromise(false);
  }

  isLeaveConfirmOpen.value = true;

  return new Promise<boolean>((resolve) => {
    resolveLeavePromise = resolve;
  });
});

onBeforeUnmount(() => {
  settleLeaveDecision(false);
});
</script>

<template>
  <div class="space-y-6">
    <header class="space-y-1">
      <h1
          class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
      >
        Моя бібліотека
      </h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Керуйте статусами читання, власними оцінками та нотатками до збережених книг.
      </p>
    </header>

    <LibraryShelf @dirty-change="handleDirtyChange" />

    <BaseModal
        :open="isLeaveConfirmOpen"
        title="Незбережені зміни"
        @close="settleLeaveDecision(false)"
    >
      <p class="text-sm text-slate-600 dark:text-slate-300">
        У вас є незбережені зміни. Вийти зі сторінки без збереження?
      </p>

      <template #footer>
        <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
              type="button"
              class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              @click="settleLeaveDecision(false)"
          >
            Залишитися
          </button>
          <button
              type="button"
              class="inline-flex items-center justify-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500"
              @click="settleLeaveDecision(true)"
          >
            Вийти без збереження
          </button>
        </div>
      </template>
    </BaseModal>
  </div>
</template>