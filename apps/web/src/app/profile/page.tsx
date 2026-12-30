import { WORKPLACE_ENVIRONMENTS } from "@grao/shared";
import { formatWorkplaceLabel } from "@grao/ui";

export default function ProfilePage() {
  return (
    <section className="shell-box">
      <span className="eyebrow">Profile · Phase 2 Target</span>
      <h1>Practitioner Ground Profile</h1>
      <p style={{ color: "var(--muted)", maxWidth: "65ch" }}>
        Practitioners configure their work sector, role title, recurring field
        problems, privacy-safe region granularity, and availability for user
        feedback inquiries.
      </p>
      <div className="pill-list" style={{ marginTop: "1rem" }}>
        {WORKPLACE_ENVIRONMENTS.map((env) => (
          <span key={env} className="pill">
            {formatWorkplaceLabel(env)}
          </span>
        ))}
      </div>
    </section>
  );
}
