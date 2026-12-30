import type { FastifyInstance } from "fastify";

export async function communitiesRoutes(app: FastifyInstance): Promise<void> {
  app.get("/status", async () => ({
    module: "communities",
    status: "phase-1-shell",
  }));
}
