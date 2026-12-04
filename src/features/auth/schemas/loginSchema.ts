import {z} from "zod"

export const LoginSchema = z.object({

    email: z.email("Please enter Valid Email").min(1,"Email is required"),
    password: z.string().min(1,"Password is required"),
    rememberMe:z.boolean().default(false)


})

export type LoginFormValues = z.input<typeof LoginSchema>;
export type LoginFormData = z.output<typeof LoginSchema>;