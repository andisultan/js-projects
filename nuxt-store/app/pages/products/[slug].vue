<script setup lang="ts">
    const { data: post, refresh } = await useAsyncData(`post-${slug}`, () => $fetch(`/api/posts/${slug}`));
</script>

<template>
    <div class="mx-auto max-w-7xl px-6 py-4">
        <h1>Products <strong>{{  $route.params.slug }}</strong></h1>
    </div>
</template>