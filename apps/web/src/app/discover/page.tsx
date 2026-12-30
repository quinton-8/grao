export default function DiscoverPage() {
  return (
    <section className="shell-box">
      <span className="eyebrow">Discover · Phase 2 Target</span>
      <h1>Closest-Practitioner Search</h1>
      <p style={{ color: "var(--muted)", maxWidth: "65ch" }}>
        This view will query <code>GET /api/v1/search/practitioners</code> using
        combined work-taxonomy relevance, related-field expansion, and PostGIS
        geographic proximity so inquirers can locate the closest practitioners
        on the ground without traveling to survey.
      </p>
    </section>
  );
}
