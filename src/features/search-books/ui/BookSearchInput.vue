<script setup lang="ts">
import { useTemplateRef } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
  }>(),
  {
    placeholder: 'Назва книги або автор',
  }
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const inputRef = useTemplateRef<HTMLInputElement>('input');

function onInput(event: Event): void {
  const target = event.target;
  if (target instanceof HTMLInputElement) {
    emit('update:modelValue', target.value);
  }
}

function clear(): void {
  emit('update:modelValue', '');
  inputRef.value?.focus();
}
</script>

<template>
  <div class="relative w-full">
    <svg
      aria-hidden="true"
      class="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    >
      <circle cx="9" cy="9" r="6" />
      <path d="m14 14 4 4" />
    </svg>

    <input
      ref="input"
      type="search"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      aria-label="Пошук книг"
      autocomplete="off"
      enterkeyhint="search"
      class="h-11 w-full rounded-xl border border-slate-300 bg-white pr-10 pl-10 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 [&::-webkit-search-cancel-button]:hidden"
      @input="onInput"
    />

    <button
      v-if="props.modelValue"
      type="button"
      aria-label="Очистити пошук"
      class="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      @click="clear"
    >
      <svg
        aria-hidden="true"
        class="h-4 w-4"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
      >
        <path d="m5 5 10 10M15 5 5 15" />
      </svg>
    </button>
  </div>
</template>
