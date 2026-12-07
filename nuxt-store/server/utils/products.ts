export interface Product {
    id: number
    name: string
    price: number
    stock: number
}

export const dummyProducts: Product[] = [
    { id: 1, name: 'Aurora Desk Lamp', price: 49, stock: 12 },
    { id: 2, name: 'Nebula Mechanical Keyboard', price: 129, stock: 5 },
    { id: 3, name: 'Orbit Wireless Mouse', price: 59, stock: 20 },
    { id: 4, name: 'Vertext Laptop Stand', price: 39, stock: 8 },
]