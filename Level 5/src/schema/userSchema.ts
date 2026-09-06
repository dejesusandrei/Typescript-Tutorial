import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export const GetUserIdSchema = z.object({
  id: z.string()
});

export type User = z.infer<typeof UserSchema>;
export type GetUserId = z.infer<typeof GetUserIdSchema>;