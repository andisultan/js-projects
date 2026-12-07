import { dummyProducts } from "~~/server/utils/products"

export default defineEventHandler((event) => {
    const query = getQuery(event)
    const queryStock = query.minStock ? Number(query.minStock) : 0
    return dummyProducts.filter(product => product.stock >= queryStock)
})