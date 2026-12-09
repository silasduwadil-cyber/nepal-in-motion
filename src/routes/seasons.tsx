import { createFileRoute, Link } from "@tanstack/react-router";
import { seasons } from "@/lib/nepal";
import { getDestination } from "@/lib/destinations";

export const Route = createFileRoute("/seasons")({
  head: () => ({
    meta: [
      { title: "When to go — Nepal" },
      { name: "description", content: "Nepal's four seasons: where to go, what to expect and which festivals fall in each." },
      { property: "og:title", content: "When to go — Nepal" },
      { property: "og:description", content: "Nepal through the year." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SeasonsPage,
});

function SeasonsPage() {
  return (
    <main className="min-h-screen bg-ambient px-6 pb-32 pt-36 text-foreground md:px-12">
      <p className="text-xs uppercase tracking-[0.4em] text-secondary">Through the year</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.9]">
        When to <em className="text-secondary">go</em>
      </h1>
      <div className="mt-20 border-t border-border">
        {seasons.map((s) => (
          <section key={s.slug} id={s.slug} className="grid gap-8 border-b border-border py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] md:gap-12">
            <div>
              <h2 className="font-display text-5xl font-light">{s.name}</h2>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-secondary">{s.months}</p>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">{s.text}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">Festivals</p>
              <p className="mt-2 font-display text-xl italic">{s.festivals.join(" · ")}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Go to</p>
              <ul className="mt-3 space-y-2">
                {s.go.map((slug) => {
                  const d = getDestination(slug);
                  return d ? (
                    <li key={slug}>
                      <Link to="/places/$slug" params={{ slug }} className="font-display text-2xl font-light transition-colors hover:text-secondary">{d.name} →</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
