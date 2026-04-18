const items = [
  "10+ Projects Delivered",
  "3+ Years Experience",
  "Full Stack Engineer",
  "Open to Work",
  "Based in Virginia",
  "AI / ML Focused",
  "Distributed Systems",
];

export function StatsTicker() {
  const doubled = [...items, ...items];
  return (
    <section
      aria-label="Quick stats"
      className="relative w-full border-y border-border/60 bg-bg/60 py-6 overflow-hidden"
    >
      <div className="marquee-track flex w-max items-center gap-10 will-change-transform">
        {doubled.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-10 shrink-0"
          >
            <span className="font-sub text-sm tracking-wide text-muted whitespace-nowrap">
              {item}
            </span>
            <span className="text-primary text-glow text-base">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
