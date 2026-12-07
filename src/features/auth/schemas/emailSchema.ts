import { z } from "zod";

// Empty value -> "Email is required" only.
// Non-empty value -> format check. pipe() skips the format check when the first step fails.
export const emailSchema = z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Please enter a valid email address"));
