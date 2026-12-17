import { AppError } from "../../common/errors/app-error.js";
import { createPaginationMeta } from "../../common/utils/pagination.util.js";
import { productRepository } from "./product.repository.js";

import type {
  CreateProductInput,
  UpdateProductInput,
  ProductQuery,
} from "./product.types.js";

export const productService = {
  async getAllProducts(query: ProductQuery) {
    const result = await productRepository.findAll(query);

    return {
      products: result.products,
      pagination: createPaginationMeta({
        page: query.page,
        limit: query.limit,
        total: result.total,
      }),
    };
  },

  async getProductById(id: string) {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  async createProduct(input: CreateProductInput) {
    return productRepository.create(input);
  },

  async updateProduct(id: string, input: UpdateProductInput) {
    const product = await productRepository.update(id, input);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  async replaceProduct(id: string, input: CreateProductInput) {
    const product = await productRepository.replace(id, input);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  async deleteProduct(id: string) {
    const deleted = await productRepository.remove(id);

    if (!deleted) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }
  },
};
