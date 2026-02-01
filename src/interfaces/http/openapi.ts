import { OpenAPIHono } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";

export const openapi = new OpenAPIHono();

openapi.doc("/docs", {
  openapi: "3.0.0",
  info: {
    title: "POS API",
    version: "1.0.0",
  },
});

export const swagger = swaggerUI({
  url: "/api/docs",
});
