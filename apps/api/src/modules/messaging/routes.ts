import type { FastifyInstance } from "fastify";

export async function messagingRoutes(app: FastifyInstance): Promise<void> {
  app.get("/status", async () => ({
    module: "messaging",
    status: "phase-1-shell",
    transport: "websockets+redis-pubsub (planned Phase 3)",
  }));
}
