<script setup lang="ts">
    definePageMeta({ middleware: 'admin' });
    const { data: stats } = await useFetch('/api/posts');
</script>

<template>
    <h1>Admin</h1>
    <p>Posts:</p>
</template>