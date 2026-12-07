<script setup lang="ts">
    const { data: posts, status, error, refresh } = await useFetch('/api/posts', { lazy: true });
    const favorites = useFavorites();
</script>
<template>
    <div class="max-w-7xl m-auto py-6">
        <p v-if="status === 'pending'">Loadding</p>
        <p v-else-if="error">Could not load posts</p>
        <NuxtLink v-for="post in posts" :key="post.slug" :to="`/posts/${post.slug}`" class="block">
            {{ post.title }}
        </NuxtLink>
        <button @click="refresh()" class="border p-2 cursor-pointer">Refresh</button>
        <button @click="(() => favorites.push('aa'))" class="border p-2 cursor-pointer">Love</button>
    </div>
</template>