import { z } from "zod";

export const ErrorResponse = z.object({
  success: z.literal(false),
  error: z.string(),
});
