import { afterAll, beforeEach, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { randomUUID } from "node:crypto";

import app from "./app.js"
import { prisma } from "./lib/prisma.js";
import { signAccessToken } from "./common/utils/jwt.util.js";

async function createAdminToken() {
  const user = await prisma.user.create({
    data: {
      name: "Stock Admin",
      email: `stock-admin-${randomUUID()}@example.com`,
      passwordHash: "integration-test-password-hash",
      role: "ADMIN",
    },
  });

  return signAccessToken({
    id: user.id,
    role: user.role,
  });
}

async function createTestProduct(stock: number) {
  return prisma.product.create({
    data: {
      name: "Test Stock Product",
      price: 100000,
      stock,
    },
  });
}

describe("API Integration Tests", () => {
  beforeEach(async () => {
    await prisma.stockMovement.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
  });

  beforeAll(async () => {
    await prisma.$executeRawUnsafe(`
      DROP TRIGGER IF EXISTS stock_movement_test_failure
      ON public.stock_movements
    `);

    await prisma.$executeRawUnsafe(`
      CREATE OR REPLACE FUNCTION public.fail_stock_movement_for_test()
      RETURNS trigger
      LANGUAGE plpgsql
      AS $$
      BEGIN
        IF NEW.note = 'ROLLBACK_TEST' THEN
          RAISE EXCEPTION 'Forced stock movement failure for integration test';
        END IF;

        RETURN NEW;
      END;
      $$
    `);

    await prisma.$executeRawUnsafe(`
      CREATE TRIGGER stock_movement_test_failure
      BEFORE INSERT ON public.stock_movements
      FOR EACH ROW
      EXECUTE FUNCTION public.fail_stock_movement_for_test()
    `);
  });

  afterAll(async () => {
    try {
      await prisma.$executeRawUnsafe(`
        DROP TRIGGER IF EXISTS stock_movement_test_failure
        ON public.stock_movements
      `);

      await prisma.$executeRawUnsafe(`
        DROP FUNCTION IF EXISTS public.fail_stock_movement_for_test()
      `);
    } finally {
      await prisma.$disconnect();
    }
  });

  describe("Authentication flow", () => {
    it("should register, promote, and login a user", async () => {
      const email = `integration-${randomUUID()}@example.com`;

      // 1. Register
      const registerResponse = await request(app)
        .post("/api/v1/auth/register")
        .send({
          name: "Integration Admin",
          email,
          password: "Password123!",
        });

      expect(registerResponse.status).toBe(201);

      const userId = registerResponse.body.data.id;

      expect(userId).toBeDefined();

      // 2. Promote user to ADMIN for testing protected routes.
      await prisma.user.update({
        where: { id: userId },
        data: { role: "ADMIN" },
      });

      // 3. Login
      const loginResponse = await request(app)
        .post("/api/v1/auth/login")
        .send({
          email,
          password: "Password123!",
        });

      expect(loginResponse.status).toBe(200);

      expect(loginResponse.body.data.accessToken).toBeDefined();

      expect(loginResponse.body.data.user.role).toBe("ADMIN");
    });
  });

  describe("Product CRUD flow", () => {
    it("should create, read, update, and delete a product", async () => {
      const email = `admin-${randomUUID()}@example.com`;

      // Register admin account
      const registerResponse = await request(app)
        .post("/api/v1/auth/register")
        .send({
          name: "Product Admin",
          email,
          password: "Password123!",
        });

      expect(registerResponse.status).toBe(201);

      const userId = registerResponse.body.data.id;

      // Promote user to ADMIN
      await prisma.user.update({
        where: { id: userId },
        data: { role: "ADMIN" },
      });

      // Login
      const loginResponse = await request(app)
        .post("/api/v1/auth/login")
        .send({
          email,
          password: "Password123!",
        });

      const accessToken = loginResponse.body.data.accessToken;

      expect(loginResponse.status).toBe(200);
      expect(accessToken).toBeDefined();

      // 1. Create product
      const createResponse = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          name: "Mechanical Keyboard",
          price: 750000,
          stock: 10,
        });

      expect(createResponse.status).toBe(201);

      const productId = createResponse.body.data.id;

      expect(productId).toBeDefined();

      // 2. Get all products
      const listResponse = await request(app)
        .get("/api/v1/products");

      expect(listResponse.status).toBe(200);

      // 3. Get product detail
      const detailResponse = await request(app)
        .get(`/api/v1/products/${productId}`);

      expect(detailResponse.status).toBe(200);

      // 4. Update product
      const updateResponse = await request(app)
        .patch(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          price: 850000,
        });

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.data.price).toBe(850000);
      expect(updateResponse.body.data.stock).toBe(10);

      // 5. Reject stock update through PATCH
      const invalidUpdateResponse = await request(app)
        .patch(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          stock: 15,
        });

      expect(invalidUpdateResponse.status).toBe(400);

      // Verify stock remains unchanged
      const unchangedProduct = await prisma.product.findUnique({
        where: { id: productId },
      });

      expect(unchangedProduct?.stock).toBe(10);

      // 6. Delete product
      const deleteResponse = await request(app)
        .delete(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${accessToken}`);

      expect(deleteResponse.status).toBe(204);

      // 7. Verify product no longer exists
      const deletedProduct = await prisma.product.findUnique({
        where: { id: productId },
      });

      expect(deletedProduct).toBeNull();
    });

    it("should reject stock updates through PATCH", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .patch(`/api/v1/products/${product.id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          stock: 100,
        });

      expect(response.status).toBe(400);

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(10);
    });

    it("should reject stock updates through PUT", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .put(`/api/v1/products/${product.id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Updated Product",
          price: 200000,
          stock: 100,
        });

      expect(response.status).toBe(400);

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(10);
    });

    it("should reject PATCH when stock is included with valid fields", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .patch(`/api/v1/products/${product.id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Updated Product",
          stock: 100,
        });

      expect(response.status).toBe(400);

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.name).toBe("Test Stock Product");
      expect(updatedProduct?.stock).toBe(10);
    });
  });

  describe("Stock flow", () => {
    it("should add stock and create stock movement", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .post(`/api/v1/products/${product.id}/stock/in`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 5,
          note: "Restock from supplier",
        });

      expect(response.status).toBe(201);

      expect(response.body.data.product.stock).toBe(15);
      expect(response.body.data.movement).toMatchObject({
        productId: product.id,
        type: "IN",
        quantity: 5,
        note: "Restock from supplier",
      });

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(15);

      const movements = await prisma.stockMovement.findMany({
        where: { productId: product.id },
      });

      expect(movements).toHaveLength(1);
    });

    it("should deduct stock and create stock movement", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .post(`/api/v1/products/${product.id}/stock/out`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 3,
          note: "Customer purchase",
        });

      expect(response.status).toBe(201);
      expect(response.body.data.product.stock).toBe(7);
      expect(response.body.data.movement.type).toBe("OUT");

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(7);
    });

    it("should reject stock deduction when stock is insufficient", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(5);

      const response = await request(app)
        .post(`/api/v1/products/${product.id}/stock/out`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 10,
        });

      expect(response.status).toBe(409);
      expect(response.body.error.code).toBe("INSUFFICIENT_STOCK");

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(5);

      const movements = await prisma.stockMovement.findMany({
        where: { productId: product.id },
      });

      expect(movements).toHaveLength(0);
    });

    it("should return 404 when product does not exist", async () => {
      const token = await createAdminToken();
      const productId = randomUUID();

      const response = await request(app)
        .post(`/api/v1/products/${productId}/stock/in`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(404);
      expect(response.body.error.code).toBe("PRODUCT_NOT_FOUND");
    });

    it("should prevent negative stock during concurrent deductions", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(5);

      const makeRequest = () =>
        request(app)
          .post(`/api/v1/products/${product.id}/stock/out`)
          .set("Authorization", `Bearer ${token}`)
          .send({ quantity: 4 });

      const responses = await Promise.all([
        makeRequest(),
        makeRequest(),
      ]);

      const statuses = responses
        .map((response) => response.status)
        .sort((a, b) => a - b);

      expect(statuses).toEqual([201, 409]);

      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(1);

      const movements = await prisma.stockMovement.findMany({
        where: { productId: product.id },
      });

      expect(movements).toHaveLength(1);
      expect(movements[0]?.quantity).toBe(4);
    });

    it("should rollback stock update when stock movement creation fails", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(10);

      const response = await request(app)
        .post(`/api/v1/products/${product.id}/stock/in`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 5,
          note: "ROLLBACK_TEST",
        });

      // Stock movement creation should fail.
      expect(response.status).toBe(500);

      // Product stock must remain unchanged.
      const updatedProduct = await prisma.product.findUnique({
        where: { id: product.id },
      });

      expect(updatedProduct?.stock).toBe(10);

      // No stock movement should be recorded.
      const movementCount = await prisma.stockMovement.count({
        where: {
          productId: product.id,
        },
      });

      expect(movementCount).toBe(0);
    });

    it("should retrieve stock history with pagination", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(0);

      // Create stock IN
      await request(app)
        .post(`/api/v1/products/${product.id}/stock/in`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 20,
          note: "Initial stock",
        });

      // Create stock OUT
      await request(app)
        .post(`/api/v1/products/${product.id}/stock/out`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          quantity: 5,
          note: "Customer order",
        });

      const response = await request(app)
        .get(`/api/v1/products/${product.id}/stock/history?page=1&limit=10`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(2);

      expect(response.body.meta.pagination.total).toBe(2);
      expect(response.body.meta.pagination.page).toBe(1);
      expect(response.body.meta.pagination.limit).toBe(10);
      expect(response.body.meta.pagination.totalPages).toBe(1);
    });

    it("should filter stock history by movement type", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(0);

      await request(app)
        .post(`/api/v1/products/${product.id}/stock/in`)
        .set("Authorization", `Bearer ${token}`)
        .send({ quantity: 20 });

      await request(app)
        .post(`/api/v1/products/${product.id}/stock/out`)
        .set("Authorization", `Bearer ${token}`)
        .send({ quantity: 5 });

      const response = await request(app)
        .get(`/api/v1/products/${product.id}/stock/history?type=IN`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].type).toBe("IN");
      expect(response.body.meta.pagination.total).toBe(1);
    });

    it("should return 404 when retrieving history for a missing product", async () => {
      const token = await createAdminToken();
      const productId = randomUUID();

      const response = await request(app)
        .get(`/api/v1/products/${productId}/stock/history`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(404);
      expect(response.body.error.code).toBe("PRODUCT_NOT_FOUND");
    });

    it("should reject invalid stock history query parameters", async () => {
      const token = await createAdminToken();
      const product = await createTestProduct(0);

      const response = await request(app)
        .get(`/api/v1/products/${product.id}/stock/history?page=0&limit=500`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(400);
    });
  });
});
