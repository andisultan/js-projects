import {
  afterAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import request from "supertest";
import { randomUUID } from "node:crypto";

import app from "./app.js"
import { prisma } from "./lib/prisma.js";

describe("API Integration Tests", () => {
  beforeEach(async () => {
    // These operations are safe because setup.ts
    // verifies that we are connected to express_api_test.
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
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

      console.log("DETAIL RESPONSE:", detailResponse.body);

      expect(detailResponse.status).toBe(200);

      // 4. Update product
      const updateResponse = await request(app)
        .patch(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          price: 850000,
          stock: 15,
        });

      expect(updateResponse.status).toBe(200);

      // 5. Delete product
      const deleteResponse = await request(app)
        .delete(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${accessToken}`);

      expect(deleteResponse.status).toBe(204);

      // 6. Verify product no longer exists
      const deletedProduct = await prisma.product.findUnique({
        where: { id: productId },
      });

      expect(deletedProduct).toBeNull();
    });
  });
});
