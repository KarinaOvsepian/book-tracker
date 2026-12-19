<script setup lang="ts">
import { watch } from 'vue';
import { RouterView } from 'vue-router';
import { useLibraryStore } from '@/entities/library-item';
import { useSessionStore } from '@/entities/session';
import { ToastContainer } from '@/shared';
import { AppHeader } from '@/widgets/header';

const sessionStore = useSessionStore();
const libraryStore = useLibraryStore();

watch(
  () => sessionStore.user?.email ?? null,
  (email) => {
    libraryStore.setActiveUser(email);
  },
  { immediate: true }
);
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors"
  >
    <AppHeader />

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <component :is="Component" :key="currentRoute.path" />
        </Transition>
      </RouterView>
    </main>

    <ToastContainer />
  </div>
</template>
