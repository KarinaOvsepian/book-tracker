<script lang="ts">
const openModalIds: symbol[] = [];
</script>

<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{
  open: boolean;
  title: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const modalId = Symbol('modal');
const panelRef = ref<HTMLElement | null>(null);
let previouslyFocused: HTMLElement | null = null;

function registerModal(): void {
  if (!openModalIds.includes(modalId)) {
    openModalIds.push(modalId);
  }
}

function unregisterModal(): void {
  const index = openModalIds.indexOf(modalId);

  if (index !== -1) {
    openModalIds.splice(index, 1);
  }

  document.body.style.overflow = openModalIds.length > 0 ? 'hidden' : '';
}

function trapFocus(event: KeyboardEvent) {
  const panel = panelRef.value;
  if (!panel) {
    return;
  }

  const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  if (focusable.length === 0) {
    event.preventDefault();
    panel.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && (active === first || active === panel)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.open || openModalIds[openModalIds.length - 1] !== modalId) {
    return;
  }

  if (event.key === 'Escape') {
    emit('close');
  } else if (event.key === 'Tab') {
    trapFocus(event);
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previouslyFocused =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      registerModal();
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeydown);
      await nextTick();
      panelRef.value?.focus();
    } else {
      unregisterModal();
      window.removeEventListener('keydown', handleKeydown);
      previouslyFocused?.focus();
      previouslyFocused = null;
    }
  },
  { immediate: true }
);

onUnmounted(() => {
  unregisterModal();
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
          ref="panelRef"
          tabindex="-1"
          class="w-full sm:max-w-lg max-h-[90dvh] flex flex-col focus:outline-none rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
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
