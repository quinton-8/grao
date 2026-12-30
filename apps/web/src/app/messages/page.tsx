export default function MessagesPage() {
  return (
    <section className="shell-box">
      <span className="eyebrow">Messages · Phase 3 Target</span>
      <h1>Direct &amp; Peer-to-Peer Messaging</h1>
      <p style={{ color: "var(--muted)", maxWidth: "65ch" }}>
        Real-time 1:1 conversations and cross-field problem-solving threads
        powered by Fastify WebSockets and Redis Pub/Sub.
      </p>
    </section>
  );
}
