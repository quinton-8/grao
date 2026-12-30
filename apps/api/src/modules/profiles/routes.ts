import type { FastifyInstance } from "fastify";
import { createPractitionerProfileSchema } from "@grao/shared";

export async function profilesRoutes(app: FastifyInstance): Promise<void> {
  app.get("/", async () => {
    return {
      status: "phase-1-shell",
      message:
        "Practitioner profile persistence will connect to PostgreSQL in Phase 2.",
      profiles: [],
    };
  });

  app.post("/validate", async (request, reply) => {
    const parsed = createPractitionerProfileSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Validation Error",
        issues: parsed.error.issues,
      });
    }

    return {
      valid: true,
      profileDraft: parsed.data,
    };
  });
}
