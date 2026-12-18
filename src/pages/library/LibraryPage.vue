<script setup lang="ts">
import { ref } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import { LibraryShelf } from '@/widgets/library-shelf';

const isFormDirty = ref(false);

function handleDirtyChange(dirty: boolean): void {
  isFormDirty.value = dirty;
}

onBeforeRouteLeave(() => {
  if (!isFormDirty.value) {
    return true;
  }

  return window.confirm('У вас є незбережені зміни. Вийти зі сторінки без збереження?');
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
  </div>
</template>
