import { z } from "zod";

export const LoginRequest = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const LoginResponse = z.object({
  success: z.literal(true),
  data: z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
});

export const RefreshRequest = z.object({
  success: z.literal(true),
  data: z.object({
    accessToken: z.string(),
  }),
});

export const RefreshResponse = z.object({
  success: z.literal(true),
  data: z.object({
    accessToken: z.string(),
  }),
});
