import { InvalidRefreshTokenError } from "@/domain/errors/auth.error";
import { RefreshTokenRepository } from "@/domain/repositories/refresh-token.repository";
import { signAccessToken } from "@/infrastructure/security/jwt";
import { createHash } from "crypto";
import { to } from "lyney";

export class RefreshTokenUseCase {
  constructor(private tokens: RefreshTokenRepository) {}

  async execute(refreshToken: string) {
    const hash = createHash("sha256").update(refreshToken).digest("hex");

    const [err, token] = await to(this.tokens.findValid(hash));
    if (err || !token) throw new InvalidRefreshTokenError();

    await this.tokens.revoke(token.id);

    return {
      accessToken: signAccessToken(token.userId),
    };
  }
}
