import type {
  Product,
  CreateProductInput,
  UpdateProductInput,
  ProductQuery,
} from "./product.types.js";

const products: Product[] = [
  {
    id: "1",
    name: "MacBook Pro",
    price: 25000000,
    stock: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "iPhone 17",
    price: 18000000,
    stock: 15,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "iPad Pro",
    price: 15000000,
    stock: 8,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const productRepository = {
  findAll(query: ProductQuery) {
    const { page, limit, search, sortBy, order } = query;

    let result = [...products];

    if (search) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    result.sort((a, b) => {
      const first = a[sortBy];
      const second = b[sortBy];

      const comparison =
        first instanceof Date && second instanceof Date
          ? first.getTime() - second.getTime()
          : typeof first === "string" && typeof second === "string"
            ? first.localeCompare(second)
            : Number(first) - Number(second);

      return order === "asc" ? comparison : -comparison;
    });

    const total = result.length;
    const startIndex = (page - 1) * limit;

    return {
      data: result.slice(startIndex, startIndex + limit),
      total,
    };
  },

  findById(id: string) {
    return products.find((product) => product.id === id);
  },

  create(input: CreateProductInput) {
    const now = new Date();

    const product: Product = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: now,
      updatedAt: now,
    };

    products.push(product);

    return product;
  },

  update(id: string, input: UpdateProductInput) {
    const product = products.find((item) => item.id === id);

    if (!product) return undefined;

    Object.assign(product, input, {
      updatedAt: new Date(),
    });

    return product;
  },

  replace(id: string, input: CreateProductInput) {
    const index = products.findIndex((item) => item.id === id);

    if (index === -1) return undefined;

    const existing = products[index];

    if (!existing) return undefined;

    const updated: Product = {
      id,
      ...input,
      createdAt: existing.createdAt,
      updatedAt: new Date(),
    };

    products[index] = updated;

    return updated;
  },

  delete(id: string) {
    const index = products.findIndex((item) => item.id === id);

    if (index === -1) return false;

    products.splice(index, 1);

    return true;
  },
};
