import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";
import { destinations } from "@/lib/destinations";
import { placeMeta, type Category } from "@/lib/geo";

const schema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/explore")({
  validateSearch: schema,
  head: () => ({
    meta: [
      { title: "Explore places — Nepal" },
      { name: "description", content: "Search and filter Nepal's mountains, lakes, heritage towns and jungles." },
      { property: "og:title", content: "Explore places — Nepal" },
      { property: "og:description", content: "Find your place in Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExplorePage,
});

const categories: Category[] = ["Mountains", "Heritage", "Lakes", "Wildlife", "Pilgrimage", "Villages"];

function ExplorePage() {
  const { q = "", category, sort = "name" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const term = q.trim().toLowerCase();

  const list = destinations
    .filter((d) => {
      const m = placeMeta[d.slug];
      if (category && m?.category !== category) return false;
      if (!term) return true;
      return [d.name, d.tag, d.region, d.lede, ...(m?.activities ?? [])].join(" ").toLowerCase().includes(term);
    })
    .sort((a, b) => {
      const ma = placeMeta[a.slug], mb = placeMeta[b.slug];
      if (sort === "altitude") return (mb?.altitude ?? 0) - (ma?.altitude ?? 0);
      if (sort === "days") return (ma?.days ?? 0) - (mb?.days ?? 0);
      return a.name.localeCompare(b.name);
    });

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur-sm transition-colors ${active ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-background/20 text-muted-foreground hover:bg-background/35 hover:text-foreground"}`;

  return (
    <main className="min-h-screen bg-ambient px-6 pb-32 pt-36 text-foreground md:px-12">
      <p className="text-xs uppercase tracking-[0.4em] text-secondary">Explorer</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.9]">
        Find your <em className="text-secondary">place</em>
      </h1>

      <section aria-label="Search and filter places" className="sticky top-24 z-30 mt-14 grid gap-5 rounded-xl border border-border/70 bg-background/55 p-5 shadow-xl shadow-background/10 backdrop-blur-xl md:top-28 md:p-6">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative block">
            <span className="sr-only">Search places</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 size-5 -translate-y-1/2 text-secondary" />
            <input
              value={q}
              onChange={(e) => navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })}
              placeholder="Search trekking, lakes, temples…"
              className="w-full border-b border-input bg-transparent py-3 pl-8 font-display text-2xl font-light outline-hidden placeholder:text-muted-foreground focus:border-secondary"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:justify-start">
            Sort
            <select
              value={sort}
              onChange={(e) => navigate({ to: ".", search: (p) => ({ ...p, sort: e.target.value === "name" ? undefined : e.target.value }) })}
              className="rounded-full border border-input bg-background/35 px-4 py-2 text-foreground backdrop-blur-md"
            >
              <option value="name">A – Z</option>
              <option value="altitude">Highest first</option>
              <option value="days">Shortest stay first</option>
            </select>
          </label>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          <button type="button" className={chip(!category)} onClick={() => navigate({ to: ".", search: (p) => ({ ...p, category: undefined }) })}>All</button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(category === c)} aria-pressed={category === c} onClick={() => navigate({ to: ".", search: (p) => ({ ...p, category: c }) })}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "place" : "places"}</p>
      {list.length === 0 ? (
        <p className="mt-16 font-display text-3xl font-light">Nothing matches — try another word.</p>
      ) : (
        <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => {
            const m = placeMeta[d.slug];
            return (
              <li key={d.slug}>
                <Link to="/places/$slug" params={{ slug: d.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-sm bg-card">
                    <img src={d.img} alt={d.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-[0.25em] text-secondary">{m?.category ?? d.tag} · {m?.province}</p>
                  <h2 className="mt-2 font-display text-3xl font-light transition-colors group-hover:text-secondary">{d.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{d.height}{m ? ` · about ${m.days} days` : ""}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
