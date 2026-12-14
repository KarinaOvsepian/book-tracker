<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
}>();
</script>

<template>
  <div
      class="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-8 sm:p-10 text-center space-y-2.5"
  >
    <h3 class="text-base font-bold text-slate-800 dark:text-slate-100">{{ title }}</h3>
    <p v-if="description" class="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
      {{ description }}
    </p>
    <div v-if="$slots.action" class="pt-2">
      <slot name="action" />
    </div>
  </div>
</template>