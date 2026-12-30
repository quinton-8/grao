import type { FastifyInstance } from "fastify";

export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.get("/status", async () => ({
    module: "auth",
    status: "phase-1-shell",
  }));
}
