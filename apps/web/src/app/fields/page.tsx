import {
  STARTER_FIELD_ADJACENCIES,
  STARTER_SECTORS,
  STARTER_WORK_FIELDS,
} from "@grao/shared";

export default function FieldsPage() {
  return (
    <>
      <span className="eyebrow">Work Categorization</span>
      <h1>Work Sectors, Sub-Domains &amp; Cross-Field Links</h1>
      <p style={{ color: "var(--muted)", maxWidth: "68ch" }}>
        Every practitioner profile in Grao maps to a sector, specific work
        field, and geographic region. Related-field links let search match the
        nearest relevant practitioner even across adjacent industries.
      </p>

      {STARTER_SECTORS.map((sector) => {
        const fields = STARTER_WORK_FIELDS.filter(
          (field) => field.sectorSlug === sector.slug,
        );
        return (
          <section key={sector.slug} style={{ marginTop: "2rem" }}>
            <h2 className="section-title">{sector.name}</h2>
            <div className="grid">
              {fields.map((field) => {
                const adjacencies = STARTER_FIELD_ADJACENCIES.filter(
                  (edge) =>
                    edge.sourceFieldSlug === field.slug ||
                    edge.targetFieldSlug === field.slug,
                );
                return (
                  <article key={field.slug} className="card">
                    <h3>{field.name}</h3>
                    <p>{field.description}</p>
                    <div className="pill-list" style={{ marginBottom: "0.7rem" }}>
                      {field.sampleRoles.map((role) => (
                        <span key={role} className="pill">
                          {role}
                        </span>
                      ))}
                    </div>
                    <div className="pill-list">
                      {field.sampleProblems.map((problem) => (
                        <span key={problem} className="pill pill-earth">
                          {problem}
                        </span>
                      ))}
                    </div>
                    {adjacencies.length > 0 && (
                      <p style={{ marginTop: "0.85rem", fontSize: "0.84rem" }}>
                        <strong>Related fields:</strong>{" "}
                        {adjacencies
                          .map((edge) =>
                            edge.sourceFieldSlug === field.slug
                              ? edge.targetFieldSlug
                              : edge.sourceFieldSlug,
                          )
                          .join(", ")}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
