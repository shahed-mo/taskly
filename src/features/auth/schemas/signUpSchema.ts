import {z} from "zod"
import { passwordSchema } from "./passwordSchema"
import { emailSchema } from "./emailSchema"

export const signUpSchema = z.object({

    name: z.string().min(1,"Name is required").min(3,"Name must be at least 3 characters")
    .max(50,"Name must not exceed 50 characters").regex(
        /^\p{L}+(?: \p{L}+)*$/u,
        "Name must contain letters only with single spaces between words"
      ),

    email: emailSchema,

    password: passwordSchema,

    confirmPassword: z.string().min(1,"Please confirm your password"),
    
    // Blank input ("" or spaces only) is normalized to undefined
    jobTitle: z.string().trim().transform((v) => (v === "" ? undefined : v)).optional(),


}).refine((data)=>!data.confirmPassword || data.password === data.confirmPassword,{
     message: "Passwords do not match",
     path:["confirmPassword"]
})

export type SignUpFormValues = z.infer<typeof signUpSchema>