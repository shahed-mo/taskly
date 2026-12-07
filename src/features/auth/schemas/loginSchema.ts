import {z} from "zod"
import { emailSchema } from "./emailSchema"

export const loginSchema = z.object({

    email: emailSchema,
    password: z.string().min(1,"Password is required"),
    rememberMe:z.boolean().default(false)


})

export type LoginFormValues = z.input<typeof loginSchema>;
export type LoginFormData = z.output<typeof loginSchema>;