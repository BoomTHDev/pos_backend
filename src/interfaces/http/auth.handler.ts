import { fail, ok } from "@/shared/http/response";
import { LoginUsecase } from "@/usecases/auth/login.usecase";
import { RefreshTokenUseCase } from "@/usecases/auth/refresh-token.usecase";
import { Context } from "hono";
import { to } from "lyney";

export const loginHandler = (uc: LoginUsecase) => {
  return async (c: Context) => {
    const body = await c.req.json();
    const [err, result] = await to(uc.execute(body.email, body.password));

    if (err) return fail(c, err, 401);
    return ok(c, result);
  };
};

export const refreshHandler = (uc: RefreshTokenUseCase) => {
  return async (c: Context) => {
    const { refreshToken } = await c.req.json();
    const [err, result] = await to(uc.execute(refreshToken));

    if (err) return fail(c, err, 401);
    return ok(c, result);
  };
};
