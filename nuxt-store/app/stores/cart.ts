interface CartItem {
    id: number
    name: string
    price: number
    qty: number
}

export const useCartStore = defineStore('cart', () => {
    const saved = useCookie<CartItem[]>('playground-card', {
        default: () => []
    })
    const items = ref<CartItem[]>(saved.value)

    watch(items, value => {
        saved.value = value
    }, { deep: true })

    const count = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))
    const total = computed(() => items.value.reduce((sum, item) => sum + item.qty * item.price, 0))

    function add(product: { id: number, name: string, price: number }) {
        const found = items.value.find(item => item.id === product.id)
        if(found) {
            found.qty++
        } else {
            items.value.push({ ...product, qty: 1 })
        }
    }

    function remove(id: number) {
        items.value = items.value.filter(item => item.id !== id)
    }

    return { items, count, total, add, remove }
})