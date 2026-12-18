<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { LoginForm } from '@/features/auth';
import { APP_ROUTES, resolveSafeRedirect } from '@/shared';

const route = useRoute();
const router = useRouter();

const redirectPath = computed<string | null>(() => {
  const resolved = resolveSafeRedirect(route.query.redirect, '');
  return resolved || null;
});

async function handleLoginSuccess(): Promise<void> {
  const target = resolveSafeRedirect(route.query.redirect, APP_ROUTES.LIBRARY);
  await router.replace(target);
}
</script>

<template>
  <section class="mx-auto w-full max-w-md py-4 sm:py-10">
    <LoginForm :redirect-path="redirectPath" @success="handleLoginSuccess" />
  </section>
</template>
