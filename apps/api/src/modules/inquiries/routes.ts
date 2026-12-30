import type { FastifyInstance } from "fastify";
import { createFieldInquirySchema } from "@grao/shared";

export async function inquiriesRoutes(app: FastifyInstance): Promise<void> {
  app.get("/", async () => {
    return {
      status: "phase-1-shell",
      message:
        "Remote field inquiries and user feedback routing will connect to PostgreSQL in Phase 3.",
      inquiries: [],
    };
  });

  app.post("/validate", async (request, reply) => {
    const parsed = createFieldInquirySchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Validation Error",
        issues: parsed.error.issues,
      });
    }

    return {
      valid: true,
      inquiryDraft: parsed.data,
    };
  });
}
