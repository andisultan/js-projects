import { dummyProducts, type Product } from "../utils/products"

export default defineEventHandler(async(event) => {
    const body = await readBody(event)
    const name = String(body?.name || '').trim()
    const price = Number(body?.price || 0)
    if(!name || price <= 0){
        throw createError({
            statusCode: 400,
            statusMessage: 'A product needs a name and a price above 0',
        })
    }
    const product: Product = {
        id: dummyProducts.length + 1,
        name,
        price,
        stock: Number(body?.stock || 0)
    }
    dummyProducts.push(product)
    setResponseStatus(event, 201)
    return product
})