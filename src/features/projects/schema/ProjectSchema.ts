import {z} from "zod"


export const AddProjectSchema = z.object({

    name:z.string().min(1,"Project Title is required")
    .min(3,"Title must be at least 3 characters").max(100,"Title must not exceed 100 characters"),

    description: z.string().max(500,"Description must not exceed 500 characters").optional()
})

export type ProjectFormValues = z.infer<typeof AddProjectSchema>