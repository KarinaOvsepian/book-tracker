<script setup lang="ts">
withDefaults(
    defineProps<{
      title?: string;
      message: string;
      showRetry?: boolean;
    }>(),
    {
      title: 'Не вдалося завантажити дані',
      showRetry: true,
    }
);

const emit = defineEmits<{
  retry: [];
}>();
</script>

<template>
  <div
      role="alert"
      class="rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-6 text-center space-y-3"
  >
    <h3 class="text-base font-bold text-rose-800 dark:text-rose-200">{{ title }}</h3>
    <p class="text-sm text-rose-600 dark:text-rose-300 max-w-md mx-auto">{{ message }}</p>
    <div v-if="showRetry" class="pt-1">
      <button
          type="button"
          class="inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          @click="emit('retry')"
      >
        Спробувати ще раз
      </button>
    </div>
  </div>
</template>