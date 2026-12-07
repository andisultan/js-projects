<script setup lang="ts">
useSeoMeta({
  title: 'About Us',
  description: 'Learn more about our company.',
  ogTitle: 'About Us',
  ogDescription: 'Learn more about our company.',
  ogType: 'website',
  robots: 'index, follow',
});

useHead({
  link: [{ rel: 'canonical', href: 'https://example.com/about' }]
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-6 py-4">
    <h1>About</h1>
  </div>
</template>
