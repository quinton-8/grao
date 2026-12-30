import type { FastifyInstance } from "fastify";
import {
  STARTER_FIELD_ADJACENCIES,
  STARTER_SECTORS,
  STARTER_WORK_FIELDS,
} from "@grao/shared";

export async function taxonomyRoutes(app: FastifyInstance): Promise<void> {
  app.get("/sectors", async () => {
    const sectors = STARTER_SECTORS.map((sector) => ({
      ...sector,
      fieldCount: STARTER_WORK_FIELDS.filter(
        (field) => field.sectorSlug === sector.slug,
      ).length,
    }));

    return { sectors };
  });

  app.get<{ Querystring: { sector?: string } }>("/fields", async (request) => {
    const { sector } = request.query;
    const fields = sector
      ? STARTER_WORK_FIELDS.filter((field) => field.sectorSlug === sector)
      : STARTER_WORK_FIELDS;

    return { fields };
  });

  app.get<{ Params: { slug: string } }>(
    "/fields/:slug/related",
    async (request, reply) => {
      const { slug } = request.params;
      const field = STARTER_WORK_FIELDS.find((item) => item.slug === slug);

      if (!field) {
        return reply.code(404).send({
          error: "Not Found",
          message: `Unknown work field: ${slug}`,
        });
      }

      const related = STARTER_FIELD_ADJACENCIES.filter(
        (edge) =>
          edge.sourceFieldSlug === slug || edge.targetFieldSlug === slug,
      )
        .map((edge) => {
          const relatedSlug =
            edge.sourceFieldSlug === slug
              ? edge.targetFieldSlug
              : edge.sourceFieldSlug;
          const relatedField = STARTER_WORK_FIELDS.find(
            (item) => item.slug === relatedSlug,
          );
          return {
            field: relatedField,
            weight: edge.weight,
            reason: edge.reason,
          };
        })
        .filter((entry) => Boolean(entry.field))
        .sort((a, b) => b.weight - a.weight);

      return { field, related };
    },
  );
}
