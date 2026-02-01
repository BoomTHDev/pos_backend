import { Hono } from "hono";
import { routes } from "@/interfaces/http/routes";
import { swagger } from "@/interfaces/http/openapi";

export const app = new Hono();

app.route("/api", routes);
app.get("/swagger", swagger);
