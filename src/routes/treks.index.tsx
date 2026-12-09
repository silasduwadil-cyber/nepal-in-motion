import { createFileRoute, Link } from "@tanstack/react-router";
import { treks } from "@/lib/treks";

export const Route = createFileRoute("/treks/")({
  head: () => ({
    meta: [
      { title: "Treks — Nepal" },
      { name: "description", content: "Nepal's great walks: Everest Base Camp, the Annapurna Circuit, Langtang, Manaslu and more." },
      { property: "og:title", content: "Treks — Nepal" },
      { property: "og:description", content: "Nepal's great walks, day by day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TreksPage,
});

function TreksPage() {
  return (
    <main className="min-h-screen bg-ambient px-6 pb-32 pt-36 text-foreground md:px-12">
      <p className="text-xs uppercase tracking-[0.4em] text-secondary">On foot</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.9]">
        The great <em className="text-secondary">walks</em>
      </h1>
      <ul className="mt-20 grid gap-12 md:grid-cols-2">
        {treks.map((t, i) => (
          <li key={t.slug}>
            <Link to="/treks/$slug" params={{ slug: t.slug }} className="group block">
              <div className="aspect-[16/10] overflow-hidden rounded-sm bg-card">
                <img src={t.img} alt={t.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
              </div>
              <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-6">
                <span className="font-display text-xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h2 className="font-display text-4xl font-light transition-colors group-hover:text-secondary">{t.name}</h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.days} · {t.grade} · {t.maxAltitude}</p>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{t.lede}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
