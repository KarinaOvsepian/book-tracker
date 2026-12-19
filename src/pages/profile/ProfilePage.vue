<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { READING_STATUS, useLibraryStore } from '@/entities/library-item';
import { useSessionStore } from '@/entities/session';
import { LogoutButton } from '@/features/auth';
import { ThemeToggle, useThemeStore } from '@/features/toggle-theme';
import { APP_ROUTES } from '@/shared';

interface StatusBreakdownItem {
  key: string;
  label: string;
  count: number;
  barClass: string;
  badgeClass: string;
}

const router = useRouter();
const sessionStore = useSessionStore();
const libraryStore = useLibraryStore();
const themeStore = useThemeStore();

const formattedLoginDate = computed(() => {
  if (!sessionStore.user) {
    return '';
  }

  const date = new Date(sessionStore.user.loggedInAt);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
});

const averageRatingLabel = computed(() =>
  libraryStore.averageRating !== null ? `${libraryStore.averageRating} / 10` : '—'
);

const statusBreakdown = computed<StatusBreakdownItem[]>(() => [
  {
    key: READING_STATUS.WANT_TO_READ,
    label: 'Хочу прочитати',
    count: libraryStore.countsByStatus[READING_STATUS.WANT_TO_READ],
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  },
  {
    key: READING_STATUS.READING,
    label: 'Читаю',
    count: libraryStore.countsByStatus[READING_STATUS.READING],
    barClass: 'bg-sky-500',
    badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  },
  {
    key: READING_STATUS.COMPLETED,
    label: 'Прочитано',
    count: libraryStore.countsByStatus[READING_STATUS.COMPLETED],
    barClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  },
]);

function getPercentage(count: number): number {
  if (libraryStore.totalCount === 0) {
    return 0;
  }

  return Math.round((count / libraryStore.totalCount) * 100);
}

async function handleLoggedOut(): Promise<void> {
  await router.replace(APP_ROUTES.BOOKS);
}
</script>

<template>
  <div v-if="sessionStore.user" class="space-y-6">
    <header class="space-y-1">
      <h1
        class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
      >
        Профіль читача
      </h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Інформація про обліковий запис, прогрес читання та налаштування вигляду.
      </p>
    </header>

    <section
      class="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="flex items-center gap-4 min-w-0">
        <div
          class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-extrabold text-white"
          aria-hidden="true"
        >
          {{ sessionStore.user.avatarInitials }}
        </div>

        <div class="min-w-0 space-y-1">
          <h2 class="truncate text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-100">
            {{ sessionStore.user.name }}
          </h2>
          <p class="truncate text-sm text-slate-600 dark:text-slate-400">
            {{ sessionStore.user.email }}
          </p>
          <p v-if="formattedLoginDate" class="text-xs text-slate-500 dark:text-slate-400">
            Сесія активна з {{ formattedLoginDate }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <LogoutButton label="Вийти з акаунта" @logged-out="handleLoggedOut" />
      </div>
    </section>

    <section aria-labelledby="reading-stats-heading" class="space-y-4">
      <h2 id="reading-stats-heading" class="text-lg font-bold text-slate-900 dark:text-slate-100">
        Статистика читання
      </h2>

      <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        <div
          class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <p class="text-xs font-medium text-slate-500 dark:text-slate-400">Усього книг</p>
          <p class="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
            {{ libraryStore.totalCount }}
          </p>
        </div>

        <div
          v-for="item in statusBreakdown"
          :key="item.key"
          class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <p class="text-xs font-medium text-slate-500 dark:text-slate-400">{{ item.label }}</p>
          <p class="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
            {{ item.count }}
          </p>
        </div>

        <div
          class="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-1 dark:border-slate-800 dark:bg-slate-900"
        >
          <p class="text-xs font-medium text-slate-500 dark:text-slate-400">Середня оцінка</p>
          <p class="mt-2 text-2xl font-extrabold text-amber-600 dark:text-amber-500 tabular-nums">
            {{ averageRatingLabel }}
          </p>
        </div>
      </div>

      <div
        class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200">Розподіл за статусами</h3>

        <div class="space-y-3">
          <div v-for="item in statusBreakdown" :key="item.key" class="space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span class="rounded-full px-2.5 py-0.5 text-xs font-medium" :class="item.badgeClass">
                {{ item.label }}
              </span>
              <span class="font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                {{ item.count }} ({{ getPercentage(item.count) }}%)
              </span>
            </div>
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                class="h-full rounded-full transition-all duration-300"
                :class="item.barClass"
                :style="{ width: `${getPercentage(item.count)}%` }"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div
        class="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="space-y-1">
          <h2 class="text-sm font-bold text-slate-900 dark:text-slate-100">Тема інтерфейсу</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Зараз активна {{ themeStore.isDark ? 'темна' : 'світла' }} тема.
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div
        class="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <RouterLink
          :to="APP_ROUTES.LIBRARY"
          class="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-indigo-700"
        >
          До бібліотеки
        </RouterLink>
        <RouterLink
          :to="APP_ROUTES.BOOKS"
          class="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          До каталогу
        </RouterLink>
      </div>
    </section>
  </div>
</template>
