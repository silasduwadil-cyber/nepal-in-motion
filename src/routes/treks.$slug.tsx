import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getTrek } from "@/lib/treks";

export const Route = createFileRoute("/treks/$slug")({
  loader: ({ params }) => {
    const trek = getTrek(params.slug);
    if (!trek) throw notFound();
    return trek;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} trek — Nepal` },
          { name: "description", content: loaderData.lede },
          { property: "og:title", content: `${loaderData.name} trek — Nepal` },
          { property: "og:description", content: loaderData.lede },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.img },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:image", content: loaderData.img },
        ]
      : [{ title: "Trek not found — Nepal" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-foreground">
      <h1 className="font-display text-5xl font-light">That trek isn't on our map</h1>
      <Link to="/treks" className="text-xs uppercase tracking-[0.3em] text-secondary">See all treks</Link>
    </main>
  ),
  errorComponent: () => (
    <main className="flex min-h-screen items-center justify-center bg-background text-foreground">This trek didn't load.</main>
  ),
  component: TrekPage,
});

function TrekPage() {
  const t = Route.useLoaderData();
  const facts: [string, string][] = [
    ["Duration", t.days], ["Highest point", t.maxAltitude], ["Grade", t.grade],
    ["Starts at", t.start], ["Best season", t.season], ["Permits", t.permits],
  ];
  return (
    <main className="min-h-screen bg-ambient text-foreground">
      <section className="relative h-[85svh] min-h-[560px]">
        <img src={t.img} alt={t.alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-shade" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 md:px-12">
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">Trek · {t.grade}</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,10vw,9rem)] font-light leading-[0.9]">{t.name}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.lede}</p>
        </div>
      </section>
      <section className="grid gap-16 px-6 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:px-12 md:py-32">
        <dl className="space-y-8 border-t border-border pt-8">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.3em] text-secondary">{k}</dt>
              <dd className="mt-2 font-display text-2xl font-light leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">The route</p>
          <ol className="mt-10 border-t border-border">
            {t.route.map((stage, i) => (
              <li key={stage} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-b border-border py-6">
                <span className="font-display text-xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl font-light">{stage}</span>
              </li>
            ))}
          </ol>
          {t.place && (
            <Link to="/places/$slug" params={{ slug: t.place }} className="mt-12 inline-block text-xs uppercase tracking-[0.3em] text-secondary">
              Read about the region →
            </Link>
          )}
          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
            Permit rules and fees change — confirm with the Nepal Tourism Board before you go. Many routes now require a licensed guide.
          </p>
        </div>
      </section>
    </main>
  );
}
