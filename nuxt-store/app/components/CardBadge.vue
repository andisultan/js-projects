<script setup lang="ts">
const cart = useCartStore();
</script>

<template>
    <span>Cart: {{ cart.count }} items</span>
</template>