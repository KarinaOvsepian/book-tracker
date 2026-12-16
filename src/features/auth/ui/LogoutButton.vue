<script setup lang="ts">
import { useSessionStore } from '@/entities/session';
import { TOAST_TYPE, useToastStore } from '@/shared';

withDefaults(
    defineProps<{
      label?: string;
      fullWidth?: boolean;
    }>(),
    {
      label: 'Вийти',
      fullWidth: false,
    }
);

const emit = defineEmits<{
  loggedOut: [];
}>();

const sessionStore = useSessionStore();
const toastStore = useToastStore();

function handleLogout(): void {
  sessionStore.clearSession();
  toastStore.showToast('Ви вийшли з облікового запису', TOAST_TYPE.INFO);
  emit('loggedOut');
}
</script>

<template>
  <button
      type="button"
      :class="[
      'inline-flex items-center justify-center rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500',
      fullWidth ? 'w-full' : '',
    ]"
      @click="handleLogout"
  >
    {{ label }}
  </button>
</template>