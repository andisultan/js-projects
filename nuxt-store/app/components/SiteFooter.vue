<script setup lang="ts">
const currentYear = new Date().getFullYear();

const footerNavigation = {
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/careers' },
  ],
  resources: [
    { label: 'Products', to: '/products' },
    { label: 'Blog', to: '/blog' },
    { label: 'FAQs', to: '/faq' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms-of-service' },
  ],
};

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
  },
];
</script>

<template>
  <footer class="border-t border-gray-200 bg-gray-50">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

      <!-- Footer Main Content -->
      <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">

        <!-- Brand -->
        <div class="lg:col-span-2">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-2 text-xl font-bold text-gray-900"
          >
            <span class="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              N
            </span>
            NuxtStore
          </NuxtLink>

          <p class="mt-4 max-w-sm text-sm leading-6 text-gray-600">
            Discover quality products at NuxtStore.
            Find the best products at competitive prices.
          </p>

          <!-- Social Links -->
          <div class="mt-6 flex items-center gap-4">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              :aria-label="social.label"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm font-medium text-gray-500 transition-colors hover:text-blue-600"
            >
              {{ social.label }}
            </a>
          </div>
        </div>

        <!-- Company Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900">
            Company
          </h3>

          <ul class="mt-4 space-y-3">
            <li
              v-for="item in footerNavigation.company"
              :key="item.to"
            >
              <NuxtLink
                :to="item.to"
                class="text-sm text-gray-600 transition-colors hover:text-blue-600"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Resources Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900">
            Resources
          </h3>

          <ul class="mt-4 space-y-3">
            <li
              v-for="item in footerNavigation.resources"
              :key="item.to"
            >
              <NuxtLink
                :to="item.to"
                class="text-sm text-gray-600 transition-colors hover:text-blue-600"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Legal Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900">
            Legal
          </h3>

          <ul class="mt-4 space-y-3">
            <li
              v-for="item in footerNavigation.legal"
              :key="item.to"
            >
              <NuxtLink
                :to="item.to"
                class="text-sm text-gray-600 transition-colors hover:text-blue-600"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

      </div>

      <!-- Footer Bottom -->
      <div class="mt-12 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-gray-500">
          &copy; {{ currentYear }} NuxtStore. All rights reserved.
        </p>

        <p class="text-sm text-gray-500">
          Built with Nuxt & Vue.
        </p>
      </div>

    </div>
  </footer>
</template>