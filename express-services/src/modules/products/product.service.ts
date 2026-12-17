import { AppError } from "../../common/errors/app-error.js";
import { createPaginationMeta } from "../../common/utils/pagination.util.js";
import { productRepository } from "./product.repository.js";
import type {
  CreateProductInput,
  UpdateProductInput,
  ProductQuery,
} from "./product.types.js";

export const productService = {
  getAllProducts(query: ProductQuery) {
    const result = productRepository.findAll(query);

    return {
      products: result.data,
      pagination: createPaginationMeta({
        page: query.page,
        limit: query.limit,
        total: result.total,
      }),
    };
  },

  getProductById(id: string) {
    const product = productRepository.findById(id);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  createProduct(input: CreateProductInput) {
    return productRepository.create(input);
  },

  updateProduct(id: string, input: UpdateProductInput) {
    const product = productRepository.update(id, input);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  replaceProduct(id: string, input: CreateProductInput) {
    const product = productRepository.replace(id, input);

    if (!product) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return product;
  },

  deleteProduct(id: string) {
    const deleted = productRepository.delete(id);

    if (!deleted) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }
  },
};
