import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../middleware/authMiddleware";

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const { name, type, description } = req.body;

    const project = await prisma.project.create({
      data: {
        name,
        type,
        description,
        creatorId: req.user.id,
      },
    });

    res.status(201).json(project);
  } catch (err: any) {
    console.error(err);

    res.status(500).json({
      message: err.message,
      stack: err.stack,
    });
  }
};

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        creator: true,
      },
    });

    res.json(projects);
  } catch (err: any) {
    console.error(err);

    res.status(500).json({
      message: err.message,
      stack: err.stack,
    });
  }
};
