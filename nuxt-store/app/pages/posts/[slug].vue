<script setup lang="ts">
    const slug = useRoute().params.slug as string;
    const { data: post, refresh } = await useAsyncData(`post-${slug}`, () => $fetch(`/api/posts/${slug}`));

    if(!post.value) {
        throw createError({
            status: 404,
            statusText: 'Post not found',
            fatal: true,
        });
    }
</script>

<template>
    <article v-if="post" class="max-w-7xl m-auto py-6">
        <h1>{{ post.title }}</h1>
        <p>{{ post.body }}</p>
    </article>
    <CommentForm :slug="slug" @posted="refresh()" />
</template>