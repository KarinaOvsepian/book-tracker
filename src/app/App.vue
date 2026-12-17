<script setup lang="ts">
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import { useSessionStore } from '@/entities/session';
import { LogoutButton } from '@/features/auth';
import { APP_NAME, APP_ROUTES, ToastContainer } from '@/shared';

const sessionStore = useSessionStore();
const route = useRoute();
const router = useRouter();

async function handleLoggedOut(): Promise<void> {
  if (route.meta.requiresAuth) {
    await router.replace(APP_ROUTES.BOOKS);
  }
}
</script>

<template>
  <div
      class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors"
  >
    <header
        class="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md"
    >
      <div
          class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
      >
        <RouterLink
            :to="APP_ROUTES.BOOKS"
            class="text-base sm:text-lg font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400"
        >
          {{ APP_NAME }}
        </RouterLink>

        <nav aria-label="Тимчасова навігація" class="flex flex-wrap items-center gap-1.5">
          <RouterLink
              :to="APP_ROUTES.BOOKS"
              active-class="bg-indigo-600 text-white hover:bg-indigo-600"
              class="rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Каталог
          </RouterLink>
          <RouterLink
              :to="APP_ROUTES.LIBRARY"
              active-class="bg-indigo-600 text-white hover:bg-indigo-600"
              class="rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Бібліотека
          </RouterLink>
          <RouterLink
              :to="APP_ROUTES.PROFILE"
              active-class="bg-indigo-600 text-white hover:bg-indigo-600"
              class="rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Профіль
          </RouterLink>
        </nav>

        <div class="flex items-center gap-2">
          <template v-if="sessionStore.isAuthenticated && sessionStore.user">
            <span
                class="hidden sm:inline text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              {{ sessionStore.user.name }}
            </span>
            <LogoutButton @logged-out="handleLoggedOut" />
          </template>
          <RouterLink
              v-else
              :to="APP_ROUTES.LOGIN"
              class="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
          >
            Увійти
          </RouterLink>
        </div>
      </div>
    </header>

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