<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import { AUTHOR_CONFIG } from '../model/constants';
import type { Author } from '../model/types';

const props = defineProps<{
  author: Author;
}>();

const initials = computed(() =>
  props.author.name
    .split(/\s+/)
    .filter((part) => part.length > 0)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
);

const photoUrl = ref(props.author.photoUrl);
const photoFailed = ref(false);

watch(
  () => props.author.photoUrl,
  (newPhotoUrl) => {
    photoUrl.value = newPhotoUrl;
    photoFailed.value = false;
  }
);

function handleImageError(): void {
  if (photoUrl.value !== AUTHOR_CONFIG.PHOTO_FALLBACK_URL) {
    photoUrl.value = AUTHOR_CONFIG.PHOTO_FALLBACK_URL;
  } else {
    photoFailed.value = true;
  }
}
</script>

<template>
  <article
    class="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:p-5"
  >
    <div
      class="relative flex h-32 w-24 shrink-0 items-center justify-center self-center overflow-hidden rounded-xl bg-slate-100 text-xl font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300 sm:self-start"
    >
      <img
        v-if="!photoFailed"
        :src="photoUrl"
        :alt="author.name"
        class="absolute inset-0 h-full w-full object-cover"
        @error="handleImageError"
      />
      <span aria-hidden="true">{{ initials }}</span>
    </div>

    <div class="min-w-0 flex-1 space-y-2">
      <h2 class="break-words text-lg font-bold text-slate-900 dark:text-slate-100">
        {{ author.name }}
      </h2>

      <p
        v-if="author.birthDate || author.deathDate"
        class="text-sm text-slate-500 dark:text-slate-400"
      >
        <template v-if="author.birthDate">{{ author.birthDate }}</template>
        <template v-if="author.birthDate && author.deathDate"> — </template>
        <template v-if="author.deathDate">{{ author.deathDate }}</template>
      </p>

      <p
        v-if="author.bio"
        class="line-clamp-4 text-sm leading-6 text-slate-600 dark:text-slate-300"
      >
        {{ author.bio }}
      </p>
    </div>
  </article>
</template>
