<script setup lang="ts">
defineProps<{
  name: string;
}>();
</script>

<template>
  <span
    class="inline-flex max-w-full items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-300"
  >
    <span class="truncate">{{ name }}</span>
  </span>
</template>
