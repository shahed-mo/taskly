import { z } from "zod";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;

export type PasswordRule = {
    id: string;
    label: string;   // shown in the hints list
    message: string; // shown as a validation error
    test: (value: string) => boolean;
};

// Single source of truth: used by passwordSchema below and by PasswordHints
export const passwordRules: PasswordRule[] = [
    {
        id: "minLength",
        label: `At least ${PASSWORD_MIN_LENGTH} characters`,
        message: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
        test: (v) => v.length >= PASSWORD_MIN_LENGTH,
    },
    {
        id: "maxLength",
        label: `No more than ${PASSWORD_MAX_LENGTH} characters`,
        message: `Password must not exceed ${PASSWORD_MAX_LENGTH} characters`,
        test: (v) => v.length <= PASSWORD_MAX_LENGTH,
    },
    {
        id: "noSpaces",
        label: "No spaces",
        message: "Password must not contain spaces",
        test: (v) => !/\s/.test(v),
    },
    {
        id: "uppercase",
        label: "One uppercase letter",
        message: "At least one uppercase letter is required",
        test: (v) => /[A-Z]/.test(v),
    },
    {
        id: "lowercase",
        label: "One lowercase letter",
        message: "At least one lowercase letter is required",
        test: (v) => /[a-z]/.test(v),
    },
    {
        id: "number",
        label: "One number",
        message: "At least one number is required",
        test: (v) => /[0-9]/.test(v),
    },
    {
        id: "special",
        label: "One special character",
        message: "At least one special character is required",
        test: (v) => /[^\p{L}\p{N}\s]/u.test(v),
    },
];

export const passwordSchema = passwordRules.reduce(
    (schema, rule) => schema.refine(rule.test, rule.message),
    z.string().min(1, "Password is required")
);