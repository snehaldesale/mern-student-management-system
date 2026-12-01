import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),

  email: z.string().trim().email().toLowerCase(),

  password: z.string().min(8).max(128),

  phone: z.string().trim().max(20).optional(),
}).strict();

export const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),

  password: z.string().min(1),
}).strict();

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),

  newPassword: z.string().min(8).max(128),
}).strict();