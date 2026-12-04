import {z} from "zod"

export const signUpSchema = z.object({

    name: z.string().min(1,"Name is required").min(3,"Name must be at least 3 characters")
    .max(50,"Name must not exceed 50 characters").regex(
        /^\p{L}+(?: \p{L}+)*$/u,
        "Name must contain letters only with single spaces between words"
      ),

    email: z.email("please enter valid Email").min(1,"Email is required"),

    password: z.string().min(1,"Password is required").min(8,"password must be at leat 8 characters")
    .max(64,"Password must not exceed 64 characters").regex(/^\S+$/, "Password must not contain spaces")
    .regex(/[A-Z]/,"At least one uppercase letter is required").regex(/[a-z]/,"At least one lowercase letter is required")
    .regex(/[0-9]/, "At least one number is required").regex(/[^\p{L}\p{N}\s]/u,"At least one special character is required"),

    confirmPassword: z.string().min(1,"Please confirm your password"),
    
    jobTitle: z.string().optional(),


}).refine((data)=>data.password === data.confirmPassword,{
     message: "Passwords do not match",
     path:["confirmPassword"]
})

export type SignUpFormValues = z.infer<typeof signUpSchema>