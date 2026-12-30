import Link from "next/link";
import { STARTER_SECTORS, STARTER_WORK_FIELDS } from "@grao/shared";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">Phase 1 Foundation</span>
        <h1>Find the closest people on the ground for any line of work.</h1>
        <p>
          Grao categorizes practitioners by where they work and what they do—across
          agriculture, farming, energy, office operations, and beyond. Ask
          real-world questions directly without traveling across regions to
          survey, or connect peers facing similar operational problems.
        </p>
        <div className="button-row">
          <Link href="/fields" className="btn btn-primary">
            Explore Work Taxonomy
          </Link>
          <Link href="/discover" className="btn btn-secondary">
            Closest-Practitioner Search
          </Link>
          <Link href="/onboarding" className="btn btn-secondary">
            Practitioner Onboarding
          </Link>
        </div>
      </section>

      <h2 className="section-title">Starter Work Sectors</h2>
      <div className="grid">
        {STARTER_SECTORS.map((sector) => {
          const fields = STARTER_WORK_FIELDS.filter(
            (field) => field.sectorSlug === sector.slug,
          );
          return (
            <article key={sector.slug} className="card">
              <h3>{sector.name}</h3>
              <p>{sector.description}</p>
              <div className="pill-list">
                {fields.map((field) => (
                  <span key={field.slug} className="pill">
                    {field.name}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
