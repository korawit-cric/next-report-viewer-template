import { z } from "zod";

export const newDataSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    department: z.string().min(1, 'Department is required'),
    dataSubjectType: z.string().optional(),
  });

  export type NewDataSchemaType = z.infer<typeof newDataSchema>;
