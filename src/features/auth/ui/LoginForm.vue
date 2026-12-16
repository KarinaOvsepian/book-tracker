<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod';
import { useForm } from 'vee-validate';
import { useSessionStore, type UserSession } from '@/entities/session';
import { TOAST_TYPE, useToastStore } from '@/shared';
import { AUTH_TIMING, DEMO_CREDENTIALS } from '../model/constants';
import { loginSchema, type LoginFormValues } from '../model/loginSchema';

defineProps<{
  redirectPath?: string | null;
}>();

const emit = defineEmits<{
  success: [session: UserSession];
}>();

const sessionStore = useSessionStore();
const toastStore = useToastStore();

const { defineField, handleSubmit, errors, isSubmitting, setValues, validate } =
    useForm<LoginFormValues>({
      validationSchema: toTypedSchema(loginSchema),
      initialValues: {
        name: '',
        email: '',
        password: '',
      },
    });

const [name, nameAttrs] = defineField('name');
const [email, emailAttrs] = defineField('email');
const [password, passwordAttrs] = defineField('password');

async function fillDemoCredentials(): Promise<void> {
  setValues({
    name: DEMO_CREDENTIALS.NAME,
    email: DEMO_CREDENTIALS.EMAIL,
    password: DEMO_CREDENTIALS.PASSWORD,
  });
  await validate();
}

const onSubmit = handleSubmit(async (values) => {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, AUTH_TIMING.SUBMIT_DELAY_MS);
  });

  const session = sessionStore.setSession({
    name: values.name,
    email: values.email,
  });

  toastStore.showToast(`Вітаємо у Book Tracker, ${session.name}!`, TOAST_TYPE.SUCCESS);
  emit('success', session);
});
</script>

<template>
  <div
      class="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-xs space-y-5"
  >
    <div class="space-y-1.5">
      <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
        Вхід у Book Tracker
      </h1>
      <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        Увійдіть, щоб керувати власною бібліотекою та переглядати статистику читання.
      </p>
    </div>

    <div
        v-if="redirectPath"
        role="status"
        class="rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/80 dark:bg-indigo-950/40 px-3.5 py-2.5 text-xs text-indigo-800 dark:text-indigo-200"
    >
      Для доступу до сторінки <strong class="font-bold">{{ redirectPath }}</strong> потрібна
      авторизація — після входу ми автоматично повернемо вас назад.
    </div>

    <form class="space-y-4" novalidate @submit="onSubmit">
      <div class="space-y-1">
        <label
            for="auth-name"
            class="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Імʼя читача
        </label>
        <input
            id="auth-name"
            v-model="name"
            v-bind="nameAttrs"
            type="text"
            autocomplete="name"
            :disabled="isSubmitting"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'auth-name-error' : undefined"
            placeholder="Наприклад: Олена Коваленко"
            class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
        />
        <p
            v-if="errors.name"
            id="auth-name-error"
            class="text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {{ errors.name }}
        </p>
      </div>

      <div class="space-y-1">
        <label
            for="auth-email"
            class="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Email
        </label>
        <input
            id="auth-email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            autocomplete="email"
            :disabled="isSubmitting"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'auth-email-error' : undefined"
            placeholder="reader@booktracker.ua"
            class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
        />
        <p
            v-if="errors.email"
            id="auth-email-error"
            class="text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {{ errors.email }}
        </p>
      </div>

      <div class="space-y-1">
        <label
            for="auth-password"
            class="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Пароль
        </label>
        <input
            id="auth-password"
            v-model="password"
            v-bind="passwordAttrs"
            type="password"
            autocomplete="current-password"
            :disabled="isSubmitting"
            :aria-invalid="Boolean(errors.password)"
            :aria-describedby="errors.password ? 'auth-password-error' : undefined"
            placeholder="Мінімум 6 символів"
            class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
        />
        <p
            v-if="errors.password"
            id="auth-password-error"
            class="text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {{ errors.password }}
        </p>
      </div>

      <div class="pt-1 flex flex-col gap-2.5">
        <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span
              v-if="isSubmitting"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
              aria-hidden="true"
          />
          <span>{{ isSubmitting ? 'Виконується вхід...' : 'Увійти' }}</span>
        </button>

        <button
            type="button"
            :disabled="isSubmitting"
            class="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-60"
            @click="fillDemoCredentials"
        >
          Заповнити демо-дані
        </button>
      </div>
    </form>
  </div>
</template>