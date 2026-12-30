import Fastify, { type FastifyInstance } from "fastify";
import { loadEnv, type ApiEnv } from "./config/env.js";
import { registerCorsPlugin } from "./plugins/cors.js";
import { authRoutes } from "./modules/auth/routes.js";
import { communitiesRoutes } from "./modules/communities/routes.js";
import { inquiriesRoutes } from "./modules/inquiries/routes.js";
import { messagingRoutes } from "./modules/messaging/routes.js";
import { profilesRoutes } from "./modules/profiles/routes.js";
import { searchRoutes } from "./modules/search/routes.js";
import { taxonomyRoutes } from "./modules/taxonomy/routes.js";

export interface BuildAppOptions {
  env?: ApiEnv;
  logger?: boolean;
}

export async function buildApp(
  options: BuildAppOptions = {},
): Promise<FastifyInstance> {
  const env = options.env ?? loadEnv();
  const app = Fastify({
    logger: options.logger ?? env.NODE_ENV !== "test",
  });

  await registerCorsPlugin(app, env.CORS_ORIGIN);

  app.get("/health", async () => ({
    service: "grao-api",
    status: "ok",
    phase: "phase-1-foundation",
    timestamp: new Date().toISOString(),
  }));

  await app.register(authRoutes, { prefix: "/api/v1/auth" });
  await app.register(taxonomyRoutes, { prefix: "/api/v1/taxonomy" });
  await app.register(profilesRoutes, { prefix: "/api/v1/profiles" });
  await app.register(searchRoutes, { prefix: "/api/v1/search" });
  await app.register(inquiriesRoutes, { prefix: "/api/v1/inquiries" });
  await app.register(messagingRoutes, { prefix: "/api/v1/messaging" });
  await app.register(communitiesRoutes, { prefix: "/api/v1/communities" });

  return app;
}
