import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(3),
  type: z.string().min(2),
  description: z.string().min(5),
});
