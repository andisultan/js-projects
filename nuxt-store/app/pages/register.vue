<script setup lang="ts">
definePageMeta({ layout: 'auth' });

useSeoMeta({
  title: 'Register',
  description: 'Create your NuxtStore account.',
  robots: 'noindex, nofollow',
});
</script>

<template>
  <div class="rounded-xl bg-white p-8 shadow-lg">
    <div class="mb-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900">
        Create Account
      </h1>
      <p class="mt-2 text-sm text-gray-500">
        Register to get started
      </p>
    </div>

    <form class="space-y-5">
      <div>
        <label for="name" class="mb-2 block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="John Doe"
          class="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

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
          placeholder="Create a password"
          class="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="submit"
        class="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Create Account
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-gray-600">
      Already have an account?

      <NuxtLink to="/login" class="font-semibold text-blue-600 hover:text-blue-700">
        Login
      </NuxtLink>
    </p>
  </div>
</template>
