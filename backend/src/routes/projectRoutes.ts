import express from "express";
import { createProject, getProjects } from "../controllers/projectController";

import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", protect, getProjects);
router.post("/", protect, createProject);

export default router;
