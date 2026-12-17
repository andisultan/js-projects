import type { RequestHandler } from "express";
import { sendSuccess } from "../../common/utils/response.util.js";
import { productService } from "./product.service.js";
import type {
  CreateProductDTO,
  UpdateProductDTO,
  ProductQueryDTO,
} from "./product.validation.js";

export const productController = {
  getAllProducts: ((
    _req,
    res,
  ) => {
    const query = res.locals.validated as ProductQueryDTO;

    const result = productService.getAllProducts(query);

    sendSuccess(res, {
      message: "Products retrieved successfully",
      data: result.products,
      pagination: result.pagination,
    });
  }) satisfies RequestHandler,

  getProductById: ((
    _req,
    res,
  ) => {
    const { id } = res.locals.validated as { id: string };

    const product = productService.getProductById(id);

    sendSuccess(res, {
      message: "Product retrieved successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  createProduct: ((
    _req,
    res,
  ) => {
    const body = res.locals.validated as CreateProductDTO;

    const product = productService.createProduct(body);

    sendSuccess(res, {
      statusCode: 201,
      message: "Product created successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  updateProduct: ((
    _req,
    res,
  ) => {
    const { id } = res.locals.validatedParams as { id: string };
    const body = res.locals.validated as UpdateProductDTO;

    const product = productService.updateProduct(id, body);

    sendSuccess(res, {
      message: "Product updated successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  replaceProduct: ((
    _req,
    res,
  ) => {
    const { id } = res.locals.validatedParams as { id: string };
    const body = res.locals.validated as CreateProductDTO;

    const product = productService.replaceProduct(id, body);

    sendSuccess(res, {
      message: "Product replaced successfully",
      data: product,
    });
  }) satisfies RequestHandler,

  deleteProduct: ((
    _req,
    res,
  ) => {
    const { id } = res.locals.validated as { id: string };

    productService.deleteProduct(id);

    // HTTP 204 must not contain a response body.
    res.status(204).send();
  }) satisfies RequestHandler,
};
