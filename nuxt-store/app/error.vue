<script setup lang="ts">
    import type { NuxtError } from '#app';
    defineProps<{ error: NuxtError }>();
</script>

<template>
    <div class="min-h-dvh flex justify-center items-center p-6">
        <div class="border p-6">
            <h1>{{  error.status }}</h1>
            <p>{{ error.statusText || 'Something went wrong' }}</p>
            <button class="border p-2 mt-4 w-full" @click="clearError({  redirect: '/' })">Back to home</button>
        </div>
    </div>
</template>