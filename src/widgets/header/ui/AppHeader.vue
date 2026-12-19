<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { useLibraryStore } from '@/entities/library-item';
import { useSessionStore } from '@/entities/session';
import { LogoutButton } from '@/features/auth';
import { ThemeToggle } from '@/features/toggle-theme';
import { APP_NAME, APP_ROUTES } from '@/shared';

interface NavItem {
  to: string;
  label: string;
  showCount?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: APP_ROUTES.BOOKS, label: 'Каталог' },
  { to: APP_ROUTES.LIBRARY, label: 'Бібліотека', showCount: true },
  { to: APP_ROUTES.PROFILE, label: 'Профіль' },
];

const route = useRoute();
const router = useRouter();
const sessionStore = useSessionStore();
const libraryStore = useLibraryStore();

const isMenuOpen = ref(false);

function isNavActive(path: string): boolean {
  return route.path === path || route.path.startsWith(`${path}/`);
}

function toggleMenu(): void {
  isMenuOpen.value = !isMenuOpen.value;
}

function closeMenu(): void {
  isMenuOpen.value = false;
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu();
  }
}

async function handleLoggedOut(): Promise<void> {
  closeMenu();
  if (route.meta.requiresAuth) {
    await router.replace(APP_ROUTES.BOOKS);
  }
}

watch(
  () => route.fullPath,
  () => {
    closeMenu();
  }
);

watch(isMenuOpen, (open) => {
  if (open) {
    window.addEventListener('keydown', handleKeydown);
  } else {
    window.removeEventListener('keydown', handleKeydown);
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-3">
        <RouterLink
          :to="APP_ROUTES.BOOKS"
          class="inline-flex shrink-0 items-center gap-2 text-base font-extrabold tracking-tight text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg sm:text-lg dark:text-indigo-400"
          @click="closeMenu"
        >
          <svg
            aria-hidden="true"
            class="h-6 w-6 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
          <span>{{ APP_NAME }}</span>
        </RouterLink>

        <nav aria-label="Основна навігація" class="hidden items-center gap-1.5 md:flex">
          <RouterLink
            v-for="item in NAV_ITEMS"
            :key="item.to"
            :to="item.to"
            :aria-current="isNavActive(item.to) ? 'page' : undefined"
            class="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            :class="
              isNavActive(item.to)
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            "
          >
            <span>{{ item.label }}</span>
            <span
              v-if="item.showCount && sessionStore.isAuthenticated && libraryStore.totalCount > 0"
              class="rounded-full px-1.5 py-0.5 text-xs tabular-nums leading-none"
              :class="
                isNavActive(item.to)
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
              "
            >
              {{ libraryStore.totalCount }}
            </span>
          </RouterLink>
        </nav>

        <div class="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />

          <template v-if="sessionStore.isAuthenticated && sessionStore.user">
            <RouterLink
              :to="APP_ROUTES.PROFILE"
              class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span
                class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white"
                aria-hidden="true"
              >
                {{ sessionStore.user.avatarInitials }}
              </span>
              <span class="max-w-32 truncate">{{ sessionStore.user.name }}</span>
            </RouterLink>
            <LogoutButton @logged-out="handleLoggedOut" />
          </template>

          <RouterLink
            v-else
            :to="APP_ROUTES.LOGIN"
            class="inline-flex items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
          >
            Увійти
          </RouterLink>
        </div>

        <div class="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            :aria-expanded="isMenuOpen"
            aria-controls="mobile-navigation"
            :aria-label="isMenuOpen ? 'Закрити меню' : 'Відкрити меню'"
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            @click="toggleMenu"
          >
            <svg
              v-if="isMenuOpen"
              aria-hidden="true"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
            <svg
              v-else
              aria-hidden="true"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div
          v-if="isMenuOpen"
          id="mobile-navigation"
          class="space-y-3 border-t border-slate-200 py-4 md:hidden dark:border-slate-800"
        >
          <nav aria-label="Мобільна навігація" class="flex flex-col gap-1">
            <RouterLink
              v-for="item in NAV_ITEMS"
              :key="item.to"
              :to="item.to"
              :aria-current="isNavActive(item.to) ? 'page' : undefined"
              class="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors"
              :class="
                isNavActive(item.to)
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              "
              @click="closeMenu"
            >
              <span>{{ item.label }}</span>
              <span
                v-if="item.showCount && sessionStore.isAuthenticated && libraryStore.totalCount > 0"
                class="rounded-full px-2 py-0.5 text-xs tabular-nums leading-none"
                :class="
                  isNavActive(item.to)
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                "
              >
                {{ libraryStore.totalCount }}
              </span>
            </RouterLink>
          </nav>

          <div class="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div v-if="sessionStore.isAuthenticated && sessionStore.user" class="space-y-3">
              <div class="flex items-center gap-3 px-1">
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  {{ sessionStore.user.avatarInitials }}
                </span>
                <div class="min-w-0">
                  <p class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {{ sessionStore.user.name }}
                  </p>
                  <p class="truncate text-xs text-slate-500 dark:text-slate-400">
                    {{ sessionStore.user.email }}
                  </p>
                </div>
              </div>
              <LogoutButton full-width @logged-out="handleLoggedOut" />
            </div>

            <RouterLink
              v-else
              :to="APP_ROUTES.LOGIN"
              class="inline-flex h-10 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              @click="closeMenu"
            >
              Увійти
            </RouterLink>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>
