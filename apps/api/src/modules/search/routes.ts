import type { FastifyInstance } from "fastify";
import {
  STARTER_FIELD_ADJACENCIES,
  STARTER_WORK_FIELDS,
  searchPractitionersQuerySchema,
} from "@grao/shared";

export async function searchRoutes(app: FastifyInstance): Promise<void> {
  app.get("/practitioners", async (request, reply) => {
    const parsed = searchPractitionersQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Invalid Search Query",
        issues: parsed.error.issues,
      });
    }

    const query = parsed.data;
    const expandedFieldSlugs = new Set<string>();

    if (query.field) {
      expandedFieldSlugs.add(query.field);
      if (query.includeRelatedFields) {
        for (const edge of STARTER_FIELD_ADJACENCIES) {
          if (edge.sourceFieldSlug === query.field) {
            expandedFieldSlugs.add(edge.targetFieldSlug);
          } else if (edge.targetFieldSlug === query.field) {
            expandedFieldSlugs.add(edge.sourceFieldSlug);
          }
        }
      }
    }

    if (query.q) {
      const needle = query.q.toLowerCase();
      for (const field of STARTER_WORK_FIELDS) {
        const searchable = [
          field.name,
          field.description,
          ...field.sampleRoles,
          ...field.sampleProblems,
        ]
          .join(" ")
          .toLowerCase();
        if (searchable.includes(needle)) {
          expandedFieldSlugs.add(field.slug);
        }
      }
    }

    return {
      status: "phase-1-shell",
      query,
      resolvedFields: Array.from(expandedFieldSlugs),
      matches: [],
    };
  });
}
