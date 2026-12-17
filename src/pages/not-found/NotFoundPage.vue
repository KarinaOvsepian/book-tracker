<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router';
import { APP_ROUTES } from '@/shared';

const route = useRoute();
</script>

<template>
  <section class="mx-auto flex w-full max-w-lg flex-col items-center py-12 sm:py-20 text-center">
    <p
        class="text-6xl sm:text-7xl font-black tracking-tight text-indigo-600 dark:text-indigo-400"
        aria-hidden="true"
    >
      404
    </p>

    <h1 class="mt-4 text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
      Сторінку не знайдено
    </h1>

    <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
      За адресою
      <code
          class="break-all rounded-md bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
      >
        {{ route.fullPath }}
      </code>
      нічого не знайдено або сторінку було переміщено.
    </p>

    <div class="mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
      <RouterLink
          :to="APP_ROUTES.BOOKS"
          class="inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 text-sm font-bold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        До каталогу книг
      </RouterLink>
    </div>
  </section>
</template>