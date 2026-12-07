<script setup lang="ts">
import { ShoppingBag } from '@lucide/vue';
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);
const navigation = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Products',
    to: '/products',
  },
  {
    label: 'About',
    to: '/about',
  },
  {
    label: 'Blog',
    to: '/posts',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

const favorites = useFavorites();
const { siteName } = useRuntimeConfig().public
const cart = useCartStore()
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-gray-200 bg-white">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

      <!-- Logo -->
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-xl font-bold text-gray-900"
        @click="closeMobileMenu"
      >
        <span class="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          N
        </span>
        {{ siteName }}
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden items-center gap-8 md:flex">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
          active-class="!text-blue-600"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="hidden items-center gap-4 md:flex">
        <span class="relative">
          <ShoppingBag /> 
          <span class="absolute text-[10px] -top-2 -right-2 bg-red-500 text-white border border-white shadow rounded-full w-5 h-5 flex items-center justify-center">{{ cart.count }}</span>
        </span>

        <NuxtLink
          to="/login"
          class="text-sm font-medium text-gray-700 hover:text-blue-600 shadow px-4 py-2 rounded-lg"
        >
          Login
        </NuxtLink>

        <NuxtLink
          to="/register"
          class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Get Started
        </NuxtLink>
      </div>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 md:hidden"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg
          v-if="!isMobileMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          class="size-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="size-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Navigation -->
    <div
      v-if="isMobileMenuOpen"
      id="mobile-navigation"
      class="border-t border-gray-200 bg-white px-4 py-4 md:hidden"
    >
      <nav class="flex flex-col gap-1">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600"
          @click="closeMobileMenu"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
        <NuxtLink
          to="/login"
          class="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          @click="closeMobileMenu"
        >
          Login
        </NuxtLink>

        <NuxtLink
          to="/register"
          class="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-blue-700"
          @click="closeMobileMenu"
        >
          Get Started
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
