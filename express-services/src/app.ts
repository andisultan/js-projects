import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";

import authRouter from "./modules/auth/auth.route.js";
import productRoutes from "./modules/products/product.route.js";

import { requestIdMiddleware } from "./middlewares/request-id.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { httpLogger } from "./middlewares/logger.middleware.js";

const app = express();

// Request identification
app.use(requestIdMiddleware);

// Global middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(httpLogger);

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  });
});

// API routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/products", productRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

export default app;
