<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
    <div class="w-full max-w-md">
      <div class="mb-8 text-center">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-2xl font-bold text-gray-900"
        >
          <span class="flex size-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            N
          </span>
          NuxtStore
        </NuxtLink>
        <p class="mt-3 text-sm text-gray-500">
          Your trusted shopping destination.
        </p>
      </div>
      <slot />
      <p class="mt-8 text-center text-sm text-gray-500">
        &copy; {{ new Date().getFullYear() }} NuxtStore. All rights reserved.
      </p>
    </div>
  </div>
</template>
