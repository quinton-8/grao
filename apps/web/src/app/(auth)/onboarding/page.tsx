export default function OnboardingPage() {
  return (
    <section className="shell-box">
      <span className="eyebrow">Onboarding · Phase 2 Target</span>
      <h1>Where Do You Work &amp; What Do You Do?</h1>
      <p style={{ color: "var(--muted)", maxWidth: "65ch" }}>
        Practitioner onboarding will validate profile submissions against{" "}
        <code>createPractitionerProfileSchema</code> in{" "}
        <code>@grao/shared</code> and save geography coordinates with PostGIS.
      </p>
    </section>
  );
}
