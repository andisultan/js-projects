import swaggerJsdoc from "swagger-jsdoc";
import { env } from "../config/env.js";

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Express Services API",
      version: "1.0.0",
      description: "REST API documentation for Express Services.",
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: "Local development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT access token.",
        },
      },
    },
    tags: [
      { name: "Health", description: "API health checks" },
      { name: "Authentication", description: "Authentication endpoints" },
      { name: "Products", description: "Product management" },
      { name: "Stock", description: "Stock management" },
    ],
  },
  apis: [
    env.NODE_ENV === "production"
      ? "./dist/modules/**/*.js"
      : "./src/modules/**/*.ts",
  ],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
