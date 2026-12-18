import type { RequestHandler } from "express";
import { sendSuccess } from "../../common/utils/response.util.js";
import { productService } from "./product.service.js";

import type {
  CreateProductDTO,
  UpdateProductDTO,
  ProductQueryDTO,
} from "./product.validation.js";

export const productController = {
  // GET /api/v1/products
  getAllProducts: (async (_req, res) => {
    const query = res.locals.validated as ProductQueryDTO;
    const result = await productService.getAllProducts(query);

    sendSuccess(res, {
      message: "Products retrieved successfully",
      data: result.products,
      pagination: result.pagination,
    });
  }) satisfies RequestHandler,

  // GET /api/v1/products/:id
  getProductById: (async (_req, res) => {
    const { id } = res.locals.validatedParams as { id: string };
    const product = await productService.getProductById(id);

    sendSuccess(res, {
      message: "Product retrieved successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  // POST /api/v1/products
  createProduct: (async (_req, res) => {
    const body = res.locals.validated as CreateProductDTO;
    const product = await productService.createProduct(body);

    sendSuccess(res, {
      statusCode: 201,
      message: "Product created successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  // PATCH /api/v1/products/:id
  updateProduct: (async (_req, res) => {
    const { id } = res.locals.validatedParams as { id: string };
    const body = res.locals.validated as UpdateProductDTO;
    const product = await productService.updateProduct(id, body);

    sendSuccess(res, {
      message: "Product updated successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  // PUT /api/v1/products/:id
  replaceProduct: (async (_req, res) => {
    const { id } = res.locals.validatedParams as { id: string };
    const body = res.locals.validated as CreateProductDTO;
    const product = await productService.replaceProduct(id, body);

    sendSuccess(res, {
      message: "Product replaced successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  // DELETE /api/v1/products/:id
  deleteProduct: (async (_req, res) => {
    const { id } = res.locals.validatedParams as { id: string };

    await productService.deleteProduct(id);

    // HTTP 204 must not contain a response body.
    res.status(204).send();
  }) satisfies RequestHandler,
};
