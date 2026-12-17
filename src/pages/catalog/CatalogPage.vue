<script setup lang="ts">
import { BookCatalog } from '@/widgets/book-catalog';
</script>

<template>
  <div class="space-y-6">
    <header class="space-y-1">
      <h1
        class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
      >
        Каталог книг
      </h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Шукайте книги в Open Library, сортуйте результати та відкривайте деталі.
      </p>
    </header>

    <BookCatalog />
  </div>
</template>
