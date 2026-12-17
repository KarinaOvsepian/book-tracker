<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { APP_ROUTES } from '@/shared';

withDefaults(
    defineProps<{
      title: string;
      description?: string;
      showWorkId?: boolean;
    }>(),
    {
      description:
          'Цей розділ перебуває в розробці та буде підключений після злиття відповідного Pull Request.',
      showWorkId: false,
    }
);

const route = useRoute();

const workId = computed<string | null>(() =>
    typeof route.params.workId === 'string' ? route.params.workId : null
);
</script>

<template>
  <section
      class="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 sm:p-10 text-center space-y-3"
  >
    <span
        class="inline-flex rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300"
    >
      Тимчасова заглушка маршруту
    </span>

    <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
      {{ title }}
    </h1>

    <p class="mx-auto max-w-md text-sm text-slate-600 dark:text-slate-400">
      {{ description }}
    </p>

    <p
        v-if="showWorkId && workId"
        class="text-xs font-medium text-slate-500 dark:text-slate-400"
    >
      Параметр маршруту <code class="font-bold text-indigo-600 dark:text-indigo-400">:workId</code>:
      <strong class="text-slate-900 dark:text-slate-100">{{ workId }}</strong>
    </p>

    <div class="pt-2">
      <RouterLink
          :to="APP_ROUTES.BOOKS"
          class="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        Перейти до каталогу
      </RouterLink>
    </div>
  </section>
</template>