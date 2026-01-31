import type { UserRepository } from "@/domain/repositories/user.repository";
import { prisma } from "./client";
import { User } from "@/domain/entities/user.entity";

export class UserRepoPrisma implements UserRepository {
  findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }
}
