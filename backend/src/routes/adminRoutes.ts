import express from "express";
import { prisma } from "../config/prisma";

const router = express.Router();

/**
 * GET /api/admin/users
 */
router.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        subscriptionPlan: true,
        isActive: true,
      },
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * PATCH /api/admin/users/:id/role
 */
router.patch("/users/:id/role", async (req, res) => {
  try {
    const { role } = req.body;

    const updated = await prisma.user.update({
      where: { id: req.params.id },
      data: { role },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/admin/logs (dummy example)
 */
router.get("/logs", async (req, res) => {
  res.json([
    { id: 1, action: "LOGIN", user: "demo@example.com" },
    { id: 2, action: "PROJECT_CREATE", user: "demo@example.com" },
  ]);
});

export default router;
