<script setup lang="ts">
import { useThemeStore } from '../model/useThemeStore';

const themeStore = useThemeStore();
</script>

<template>
  <button
    type="button"
    :aria-pressed="themeStore.isDark"
    :aria-label="themeStore.isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'"
    class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
    @click="themeStore.toggleTheme()"
  >
    <svg
      v-if="themeStore.isDark"
      aria-hidden="true"
      class="h-4 w-4 text-amber-400 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
    <svg
      v-else
      aria-hidden="true"
      class="h-4 w-4 text-slate-600 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
    <span class="hidden sm:inline">{{ themeStore.isDark ? 'Світла' : 'Темна' }}</span>
  </button>
</template>
