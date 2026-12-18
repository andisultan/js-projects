import type { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import app from "../../app.js";

const JWT_SECRET = env.JWT_SECRET;

const { createProductMock, findByIdMock } = vi.hoisted(() => ({
  createProductMock: vi.fn(),
  findByIdMock: vi.fn(),
}));

vi.mock("../../modules/auth/auth.repository.js", () => ({
  authRepository: {
    findById: findByIdMock,
  },
}));

vi.mock("./product.controller.js", () => ({
  productController: {
    getAllProducts: vi.fn((_req, res) => {
      return res.status(200).json({ success: true });
    }),

    getProductById: vi.fn((_req, res) => {
      return res.status(200).json({ success: true });
    }),

    createProduct: (_req: Request, res: Response) => {
      createProductMock();

      return res.status(201).json({
        success: true,
        message: "Product created successfully",
      });
    },

    updateProduct: vi.fn(),
    replaceProduct: vi.fn(),
    deleteProduct: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});


if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

const TEST_USER_ID = "550e8400-e29b-41d4-a716-446655440000";

function createToken(
  role: "USER" | "ADMIN",
  expiresIn = "15m",
) {
  return jwt.sign(
    { role },
    JWT_SECRET!,
    {
      subject: TEST_USER_ID,
      expiresIn: expiresIn as jwt.SignOptions["expiresIn"],
      algorithm: "HS256",
    },
  );
}

describe("Product authentication and authorization", () => {
  describe("POST /api/v1/products authentication", () => {
    it("should reject requests without token", async () => {
      const response = await request(app)
        .post("/api/v1/products")
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(401);
      expect(findByIdMock).not.toHaveBeenCalled();
    });

    it("should reject invalid token", async () => {
      const response = await request(app)
        .post("/api/v1/products")
        .set("Authorization", "Bearer invalid-token")
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(401);
      expect(findByIdMock).not.toHaveBeenCalled();
    });

    it("should reject expired token", async () => {
      const expiredToken = createToken("ADMIN", "-1s");

      const response = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${expiredToken}`)
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(401);
      expect(findByIdMock).not.toHaveBeenCalled();
    });

    it("should reject token when user no longer exists", async () => {
      const token = createToken("ADMIN");

      findByIdMock.mockResolvedValue(null);

      const response = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(401);
      expect(findByIdMock).toHaveBeenCalledOnce();
      expect(createProductMock).not.toHaveBeenCalled();
    });
  });

  describe("POST /api/v1/products authorization", () => {
    it("should reject USER role", async () => {
      const token = createToken("USER");

      findByIdMock.mockResolvedValue({
        id: TEST_USER_ID,
        role: "USER",
      });

      const response = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(403);
      expect(createProductMock).not.toHaveBeenCalled();
    });

    it("should allow ADMIN role", async () => {
      const token = createToken("ADMIN");

      findByIdMock.mockResolvedValue({
        id: TEST_USER_ID,
        role: "ADMIN",
      });

      const response = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Keyboard",
          price: 500000,
          stock: 10,
        });

      expect(response.status).toBe(201);
      expect(createProductMock).toHaveBeenCalledOnce();
    });

    it("should use the latest role from database", async () => {
        const token = createToken("USER");

        // Database says the user is now ADMIN.
        findByIdMock.mockResolvedValue({
            id: TEST_USER_ID,
            role: "ADMIN",
        });

        const response = await request(app)
            .post("/api/v1/products")
            .set("Authorization", `Bearer ${token}`)
            .send({
            name: "Keyboard",
            price: 500000,
            stock: 10,
            });

        expect(response.status).toBe(201);
        expect(createProductMock).toHaveBeenCalledOnce();
    });
  });

  describe("GET /api/v1/products public access", () => {
    it("should allow access without token", async () => {
      const response = await request(app)
        .get("/api/v1/products");

      expect(response.status).toBe(200);
      expect(findByIdMock).not.toHaveBeenCalled();
    });
  });
});
