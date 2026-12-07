<script setup lang="ts">
const { data: products, status, error,  refresh } = await useFetch('/api/products', { lazy: true, default: () => [] });
const cart = useCartStore()
</script>

<template>
    <div class="mx-auto max-w-7xl px-6 py-4">
        <h1>Products</h1>
        <p v-if="status === 'pending'">Loading...</p>
        <p v-else-if="error">
            Could not load products: {{ error.message }}
        </p>
        <div v-else-if="products.length" class="grid grid-cols-4 gap-6">
            <article
                v-for="product in products"
                :key="product.id"
                class="border p-4"
            >
                <h2>{{ product.name }}</h2>
                <p>{{ product.price }}</p>
                <UiButton @click="cart.add(product)">Button</UiButton>
            </article>
        </div>
        <p v-else>No products found.</p>
        <button
            @click="refresh()"
            :disabled="status === 'pending'"
            class="border p-2 cursor-pointer disabled:opacity-50"
        >
            Refresh
        </button>
    </div>
</template>