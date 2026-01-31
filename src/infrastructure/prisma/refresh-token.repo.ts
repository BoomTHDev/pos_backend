import { RefreshToken } from "@/domain/entities/refresh-token.entity";
import type { RefreshTokenRepository } from "@/domain/repositories/refresh-token.repository";
import { prisma } from "./client";

export class RefreshTokenRepoPrisma implements RefreshTokenRepository {
  async create(data: Omit<RefreshToken, "id" | "revoked">): Promise<void> {
    await prisma.refreshToken.create({ data });
  }

  findValid(tokenHash: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findFirst({
      where: {
        tokenHash,
        revoked: false,
        expiresAt: { gt: new Date() },
      },
    });
  }

  async revoke(id: string): Promise<void> {
    await prisma.refreshToken.update({
      where: { id },
      data: { revoked: true },
    });
  }
}
