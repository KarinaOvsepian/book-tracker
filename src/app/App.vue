<script setup lang="ts">
import { ToastContainer } from '@/shared';
</script>

<template>
  <div
      class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors"
  >
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div
          class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs"
      >
        <h1 class="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
          Book Tracker — FSD Architecture Ready
        </h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Базовий каркас Vue 3 + TypeScript + Pinia + Tailwind CSS v4 налаштовано.
        </p>
      </div>
    </main>
    <ToastContainer />
  </div>
</template>