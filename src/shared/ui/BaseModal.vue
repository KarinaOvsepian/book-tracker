<script setup lang="ts">
import { onUnmounted, watch } from 'vue';

const props = defineProps<{
  open: boolean;
  title: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open) {
    emit('close');
  }
}

watch(
    () => props.open,
    (isOpen) => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeydown);
      } else {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeydown);
      }
    },
    { immediate: true }
);

onUnmounted(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <Teleport to="body">
    <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
      <div
          v-if="open"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          class="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
          @click.self="emit('close')"
      >
        <div
            class="w-full sm:max-w-lg max-h-[90dvh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
        >
          <div
              class="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 shrink-0"
          >
            <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {{ title }}
            </h2>
            <button
                type="button"
                aria-label="Закрити вікно"
                class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
                @click="emit('close')"
            >
              ✕
            </button>
          </div>

          <div class="p-5 overflow-y-auto">
            <slot />
          </div>

          <div
              v-if="$slots.footer"
              class="border-t border-slate-200 dark:border-slate-800 px-5 py-3.5 shrink-0 bg-slate-50/70 dark:bg-slate-900/80 rounded-b-2xl"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>