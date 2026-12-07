<script setup lang="ts">
definePageMeta({ layout: 'auth' });

useSeoMeta({
  title: 'Login',
  description: 'Login to your NuxtStore account.',
  robots: 'noindex, nofollow',
});

const oneDay = 60 * 60 * 24;
const token = useCookie('admin-token', { maxAge: oneDay });
const input = ref('');
function login() {
  token.value = input.value;
  navigateTo('/admin');
}
</script>

<template>
  <div class="rounded-xl bg-white p-8 shadow-lg">
    <div class="mb-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900">
        Welcome Back
      </h1>

      <p class="mt-2 text-sm text-gray-500">
        Login to your account
      </p>
    </div>

    <form class="space-y-5" @submit.prevent="login">
      <div>
        <label for="email" class="mb-2 block text-sm font-medium text-gray-700">
          Email Address
        </label>

        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          class="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label for="password" class="mb-2 block text-sm font-medium text-gray-700">
          Password
        </label>

        <input
          id="password"
          type="password"
          v-model="input"
          placeholder="Enter your password"
          class="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="submit"
        class="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Login
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-gray-600">
      Don't have an account?

      <NuxtLink to="/register" class="font-semibold text-blue-600 hover:text-blue-700">
        Register
      </NuxtLink>
    </p>
  </div>
</template>