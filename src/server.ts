import { createApp } from "./app";
import { env } from "./config/env";

async function startServer() {
  const app = createApp();

  const port = env.PORT || 3000;

  console.log(`🚀 Server starting on port ${port}...`);

  try {
    Bun.serve({
      fetch: app.fetch,
      port,
    });

    console.log(`✅ Server is running on http://localhost:${port}`);
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
