import { Router } from "express";
import { prisma } from "../../lib/prisma.js";

const router = Router();

// Liveness check
router.get("/live", (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "Application is alive",
  });
});

// Readiness check
router.get("/ready", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      success: true,
      message: "Application is ready",
      checks: {
        database: "connected",
      },
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: "Application is not ready",
      checks: {
        database: "unavailable",
      },
    });
  }
});

export default router;