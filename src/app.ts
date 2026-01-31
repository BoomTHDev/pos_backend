import { Hono } from "hono";
import { errorMiddleware } from "./shared/middleware/error.middleware";
import authRoutes from "./modules/auth/auth.routes";
import healthRoutes from "./modules/health/health.routes";

/**
 * Create and configure Hono application
 */
export function createApp(): Hono {
  const app = new Hono();

  // Global middleware
  app.use(errorMiddleware);

  // Health check route (no auth required)
  app.route("/health", healthRoutes);

  // Auth routes (no auth required)
  app.route("/auth", authRoutes);

  // 404 handler
  app.notFound((c) => c.json({ success: false, message: "Not Found" }, 404));

  return app;
}
