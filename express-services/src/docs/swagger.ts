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
      schemas: {
        PublicUser: {
          type: "object",
          required: [
            "id",
            "name",
            "email",
            "role",
            "createdAt",
            "updatedAt",
          ],
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "John Doe" },
            email: { type: "string", format: "email", example: "john@example.com" },
            role: { type: "string", enum: ["USER", "ADMIN"], example: "USER" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },

        RegisterRequest: {
          type: "object",
          required: ["name", "email", "password"],
          additionalProperties: false,
          properties: {
            name: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              maxLength: 255,
              example: "john@example.com",
            },
            password: {
              type: "string",
              minLength: 8,
              maxLength: 72,
              format: "password",
              example: "StrongPassword123",
            },
          },
        },

        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          additionalProperties: false,
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "StrongPassword123",
            },
          },
        },

        RegisterResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "User registered successfully" },
            data: {
              $ref: "#/components/schemas/PublicUser",
            },
          },
        },

        LoginResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Login successful" },
            data: {
              type: "object",
              properties: {
                user: {
                  $ref: "#/components/schemas/PublicUser",
                },
                accessToken: {
                  type: "string",
                  example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                },
                tokenType: {
                  type: "string",
                  enum: ["Bearer"],
                  example: "Bearer",
                },
              },
            },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Invalid email or password" },
            error: {
              type: "object",
              properties: {
                code: { type: "string", example: "INVALID_CREDENTIALS" },
              },
            },
          },
        },

        Product: {
          type: "object",
          required: ["id", "name", "price", "stock", "createdAt", "updatedAt"],
          properties: {
            id: {
              type: "string",
              format: "uuid",
              example: "550e8400-e29b-41d4-a716-446655440000",
            },
            name: {
              type: "string",
              example: "Mechanical Keyboard",
            },
            price: {
              type: "number",
              format: "double",
              example: 750000,
            },
            stock: {
              type: "integer",
              example: 25,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateProductRequest: {
          type: "object",
          additionalProperties: false,
          required: ["name", "price", "stock"],
          properties: {
            name: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              example: "Mechanical Keyboard",
            },
            price: {
              type: "number",
              exclusiveMinimum: 0,
              example: 750000,
            },
            stock: {
              type: "integer",
              minimum: 0,
              example: 25,
            },
          },
        },

        UpdateProductRequest: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: {
            name: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              example: "Mechanical Keyboard Pro",
            },
            price: {
              type: "number",
              exclusiveMinimum: 0,
              example: 850000,
            },
          },
        },

        ReplaceProductRequest: {
          type: "object",
          additionalProperties: false,
          required: ["name", "price"],
          properties: {
            name: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              example: "Mechanical Keyboard Pro",
            },
            price: {
              type: "number",
              exclusiveMinimum: 0,
              example: 850000,
            },
          },
        },

        ProductListResponse: {
          type: "object",
          required: ["success", "message", "data", "meta"],
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Products retrieved successfully",
            },
            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Product",
              },
            },
            meta: {
              type: "object",
              properties: {
                pagination: {
                  type: "object",
                  properties: {
                    page: { type: "integer", example: 1 },
                    limit: { type: "integer", example: 10 },
                    total: { type: "integer", example: 50 },
                    totalPages: { type: "integer", example: 5 },
                  },
                },
              },
            },
          },
        },

        ProductResponse: {
          type: "object",
          required: ["success", "message", "data"],
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Product retrieved successfully",
            },
            data: {
              $ref: "#/components/schemas/Product",
            },
          },
        },

        StockMovement: {
          type: "object",
          required: ["id", "productId", "type", "quantity", "note", "createdAt"],
          properties: {
            id: {
              type: "string",
              format: "uuid",
              example: "550e8400-e29b-41d4-a716-446655440000",
            },
            productId: {
              type: "string",
              format: "uuid",
              example: "550e8400-e29b-41d4-a716-446655440001",
            },
            type: {
              type: "string",
              enum: ["IN", "OUT"],
              example: "IN",
            },
            quantity: {
              type: "integer",
              minimum: 1,
              example: 20,
            },
            note: {
              type: "string",
              nullable: true,
              maxLength: 255,
              example: "Initial stock",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        AdjustStockRequest: {
          type: "object",
          additionalProperties: false,
          required: ["quantity"],
          properties: {
            quantity: {
              type: "integer",
              minimum: 1,
              example: 20,
            },
            note: {
              type: "string",
              maxLength: 255,
              example: "Restock from supplier",
            },
          },
        },

        StockAdjustmentResponse: {
          type: "object",
          required: ["success", "message", "data"],
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Stock increased successfully",
            },
            data: {
              type: "object",
              properties: {
                product: {
                  $ref: "#/components/schemas/Product",
                },
                movement: {
                  $ref: "#/components/schemas/StockMovement",
                },
              },
            },
          },
        },

        StockHistoryResponse: {
          type: "object",
          required: ["success", "message", "data", "meta"],
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Stock history retrieved successfully",
            },
            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/StockMovement",
              },
            },
            meta: {
              type: "object",
              properties: {
                pagination: {
                  type: "object",
                  properties: {
                    page: { type: "integer", example: 1 },
                    limit: { type: "integer", example: 10 },
                    total: { type: "integer", example: 25 },
                    totalPages: { type: "integer", example: 3 },
                  },
                },
              },
            },
          },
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
