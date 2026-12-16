import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { STORAGE_KEYS, THEME, type Theme } from '@/shared';

export const useThemeStore = defineStore(
  'theme',
  () => {
    const theme = ref<Theme>(THEME.LIGHT);

    const isDark = computed(() => theme.value === THEME.DARK);

    watch(
      theme,
      (currentTheme) => {
        document.documentElement.classList.toggle('dark', currentTheme === THEME.DARK);
      },
      { immediate: true }
    );

    function toggleTheme(): void {
      theme.value = theme.value === THEME.DARK ? THEME.LIGHT : THEME.DARK;
    }

    function setTheme(nextTheme: Theme): void {
      theme.value = nextTheme;
    }

    return {
      theme,
      isDark,
      toggleTheme,
      setTheme,
    };
  },
  {
    persist: {
      key: STORAGE_KEYS.THEME,
      pick: ['theme'],
    },
  }
);
