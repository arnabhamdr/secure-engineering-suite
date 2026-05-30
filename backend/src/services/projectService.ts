import { prisma } from "../config/prisma";

export const createNewProject = async (
  name: string,
  type: string,
  description: string,
  creatorId: string,
) => {
  return prisma.project.create({
    data: {
      name,
      type,
      description,
      creatorId,
    },
  });
};

export const fetchProjects = async () => {
  return prisma.project.findMany({
    include: {
      creator: true,
    },
  });
};

export const deleteProjectById = async (id: string) => {
  return prisma.project.delete({
    where: { id },
  });
};
