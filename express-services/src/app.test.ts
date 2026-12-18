import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./app.js";

describe("Application", () => {
  describe("GET /health", () => {
    it("should return 200 when API is running", async () => {
      const response = await request(app).get("/health");
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        success: true,
        message: "API is running",
      });
    });
  });

  describe("Unknown routes", () => {
    it("should return 404 for an unknown endpoint", async () => {
      const response = await request(app).get("/unknown-route");

      expect(response.status).toBe(404);
    });
  });
});
