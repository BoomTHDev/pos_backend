import { UserRepository } from "@/domain/repositories/user.repository";
import { RefreshTokenRepository } from "@/domain/repositories/refresh-token.repository";
import { to } from "lyney";
import { InvalidCredentialsError } from "@/domain/errors/auth.error";
import { verifyPassword } from "@/infrastructure/security/password";
import { randomUUID, createHash } from "crypto";
import { signAccessToken } from "@/infrastructure/security/jwt";

export class LoginUsecase {
  constructor(
    private users: UserRepository,
    private tokens: RefreshTokenRepository,
  ) {}

  async execute(email: string, password: string) {
    const [err1, user] = await to(this.users.findByEmail(email));
    if (err1 || !user) throw new InvalidCredentialsError();

    const valid = await verifyPassword(password, user.password);
    if (!valid) throw new InvalidCredentialsError();

    const refresh = randomUUID();
    const hash = createHash("sha256").update(refresh).digest("hex");

    await this.tokens.create({
      tokenHash: hash,
      userId: user.id,
      expiresAt: new Date(Date.now() + 30 * 86400_000), // 30 days
    });

    return {
      accessToken: signAccessToken(user.id),
      refreshToken: refresh,
    };
  }
}
