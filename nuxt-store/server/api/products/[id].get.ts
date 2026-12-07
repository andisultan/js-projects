import { dummyProducts } from "~~/server/utils/products"

export default defineEventHandler((event) => {
    const id = Number(getRouterParam(event, 'id'))
    const product = dummyProducts.find(item => item.id === id)
    if(!product) {
        throw createError({
            statusCode: 404,
            statusMessage: `No product with id ${id}`,
        })
    }
    return product
})