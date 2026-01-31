import { env } from "@/config/env";
import { sign, SignOptions } from "jsonwebtoken";

const ACCESS_SECRET = env.JWT.ACCESS_SECRET;

export const signAccessToken = (userId: string) => {
  return sign({ sub: userId }, ACCESS_SECRET, {
    expiresIn: env.JWT.ACCESS_TTL as SignOptions["expiresIn"],
  });
};
