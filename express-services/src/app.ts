import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";

// Routes modules
import authRouter from "./modules/auth/auth.route.js";
import productRoutes from "./modules/products/product.route.js";

// Middlewares
import { requestIdMiddleware } from "./middlewares/request-id.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { httpLogger } from "./middlewares/logger.middleware.js";
import { apiLimiter } from "./middlewares/rate-limit.middleware.js";
// Config
import { corsOptions } from "./config/cors.js";

const app = express();

// Request identification
app.use(requestIdMiddleware);

// Security headers
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(httpLogger);

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  });
});

// API rate limiting
app.use("/api/v1", apiLimiter);

// Request body limits
app.use(express.json({ limit: "100kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "100kb",
  }),
);

// API routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/products", productRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

export default app;
