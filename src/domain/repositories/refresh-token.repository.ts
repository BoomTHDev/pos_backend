import type { RefreshToken } from "@/domain/entities/refresh-token.entity";

export interface RefreshTokenRepository {
  create(data: Omit<RefreshToken, "id" | "revoked">): Promise<void>;
  findValid(tokenHash: string): Promise<RefreshToken | null>;
  revoke(id: string): Promise<void>;
}
