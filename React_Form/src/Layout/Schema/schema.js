

import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email"),

  password: z
    .string()
    .trim()
    .min(1, "Password is required")
    .min(8, "Minimum 8 characters")
});