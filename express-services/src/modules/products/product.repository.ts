import { Prisma } from "../../generated/prisma/client.js";
import type { Product as PrismaProduct } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/prisma.js";

import type {
  Product,
  CreateProductInput,
  UpdateProductInput,
  ProductQuery,
} from "./product.types.js";

// Convert Prisma Decimal into JavaScript number
function toProduct(product: PrismaProduct): Product {
  return {
    ...product,
    price: Number(product.price),
  };
}

// Check whether a Prisma error means record not found
function isRecordNotFound(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  );
}

// GET products with filtering, sorting, and pagination
async function findAll(query: ProductQuery) {
  const where: Prisma.ProductWhereInput = query.search
    ? {
        name: {
          contains: query.search,
          mode: "insensitive",
        },
      }
    : {};

  const orderBy: Prisma.ProductOrderByWithRelationInput = {
    [query.sortBy]: query.order,
  };

  const skip = (query.page - 1) * query.limit;

  const [products, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: query.limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products: products.map(toProduct),
    total,
  };
}

// GET product by ID
async function findById(id: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { id },
  });

  return product ? toProduct(product) : null;
}

// CREATE product
async function create(
  input: CreateProductInput,
): Promise<Product> {
  const product = await prisma.product.create({
    data: input,
  });

  return toProduct(product);
}

// PATCH product partially
async function update(
  id: string,
  input: UpdateProductInput,
): Promise<Product | null> {
  try {
    const product = await prisma.product.update({
      where: { id },
      data: input,
    });

    return toProduct(product);
  } catch (error) {
    if (isRecordNotFound(error)) {
      return null;
    }

    throw error;
  }
}

// PUT product completely
async function replace(
  id: string,
  input: CreateProductInput,
): Promise<Product | null> {
  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        name: input.name,
        price: input.price,
        stock: input.stock,
      },
    });

    return toProduct(product);
  } catch (error) {
    if (isRecordNotFound(error)) {
      return null;
    }

    throw error;
  }
}

// DELETE product
async function remove(id: string): Promise<boolean> {
  const result = await prisma.product.deleteMany({
    where: { id },
  });

  return result.count > 0;
}

export const productRepository = {
  findAll,
  findById,
  create,
  update,
  replace,
  remove,
};
