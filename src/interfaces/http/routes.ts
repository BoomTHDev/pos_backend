import { UserRepoPrisma } from "@/infrastructure/prisma/user.repo";
import { RefreshTokenRepoPrisma } from "@/infrastructure/prisma/refresh-token.repo";
import { openapi } from "./openapi";
import {
  LoginRequest,
  LoginResponse,
  RefreshRequest,
  RefreshResponse,
} from "./schemas/auth.schema";
import { ErrorResponse } from "./schemas/error.schema";
import { loginHandler, refreshHandler } from "./auth.handler";
import { LoginUsecase } from "@/usecases/auth/login.usecase";
import { RefreshTokenUseCase } from "@/usecases/auth/refresh-token.usecase";

const userRepo = new UserRepoPrisma();
const tokenRepo = new RefreshTokenRepoPrisma();

openapi.openapi(
  {
    method: "post",
    path: "api/auth/login",
    request: {
      body: {
        content: {
          "application/json": {
            schema: LoginRequest,
          },
        },
      },
    },
    responses: {
      200: {
        description: "Login success",
        content: {
          "application/json": {
            schema: LoginResponse,
          },
        },
      },
      401: {
        description: "Login failed",
        content: {
          "application/json": {
            schema: ErrorResponse,
          },
        },
      },
    },
  },
  loginHandler(new LoginUsecase(userRepo, tokenRepo)),
);

openapi.openapi(
  {
    method: "post",
    path: "api/auth/refresh",
    request: {
      body: {
        content: {
          "application/json": {
            schema: RefreshRequest,
          },
        },
      },
    },
    responses: {
      200: {
        description: "Refresh success",
        content: {
          "application/json": {
            schema: RefreshResponse,
          },
        },
      },
      401: {
        description: "Refresh failed",
        content: {
          "application/json": {
            schema: ErrorResponse,
          },
        },
      },
    },
  },
  refreshHandler(new RefreshTokenUseCase(tokenRepo)),
);

export const routes = openapi;
