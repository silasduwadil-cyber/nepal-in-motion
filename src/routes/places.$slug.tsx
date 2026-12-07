import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { destinations, getDestination, type Destination } from "@/lib/destinations";

export const Route = createFileRoute("/places/$slug")({
  head: ({ params }) => {
    const place = getDestination(params.slug);
    const title = place ? `${place.name} — Nepal` : "Place unavailable — Nepal";
    const description = place ? place.lede : "This place could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  loader: ({ params }): Destination => {
    const place = getDestination(params.slug);
    if (!place) throw notFound();
    return place;
  },
  component: PlacePage,
});

function useDrift(ref: React.RefObject<HTMLImageElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 900) * 0.18;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.2)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

function PlacePage() {
  const place = Route.useLoaderData();
  const imgRef = useRef<HTMLImageElement>(null);
  useDrift(imgRef);

  const i = destinations.findIndex((d) => d.slug === place.slug);
  const prev = destinations[(i - 1 + destinations.length) % destinations.length] ?? place;
  const next = destinations[(i + 1) % destinations.length] ?? place;

  const facts = [
    ["Region", place.region],
    ["Height", place.height],
    ["Best time", place.season],
  ];

  return (
    <div className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference md:px-12">
        <Link to="/" className="font-display text-2xl tracking-[0.3em]">
          NEPAL
        </Link>
        <Link to="/" className="text-xs uppercase tracking-[0.25em]">
          All places
        </Link>
      </header>

      <section className="relative h-[100svh] min-h-[640px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={imgRef}
            src={place.img}
            alt={place.alt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full scale-[1.2] object-cover will-change-transform"
          />
        </div>
        <div className="absolute inset-0 bg-shade" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-12">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-secondary">{place.tag}</p>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] font-light leading-[0.9]">{place.name}</h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">{place.lede}</p>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-40">
        <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <dl className="space-y-8 border-t border-border pt-8">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-[0.3em] text-secondary">{k}</dt>
                <dd className="mt-2 font-display text-2xl font-light">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
            {place.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-6 py-24 md:px-12 md:py-32">
        <h2 className="font-display text-5xl font-light md:text-7xl">
          What to <em className="text-secondary">look for</em>
        </h2>
        <ul className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {place.highlights.map((h) => (
            <li key={h} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border pb-6">
              <span className="text-primary">✦</span>
              <span className="text-muted-foreground">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary">Getting there</p>
        <p className="mt-6 max-w-3xl font-display text-3xl font-light leading-snug md:text-4xl">{place.gettingThere}</p>
        <p className="mt-8 max-w-2xl text-xs text-muted-foreground">
          Routes, seasons and access rules shift year to year — check current trail, permit and visa information on
          official Nepal Tourism Board and Immigration sites before you travel.
        </p>
      </section>

      <nav className="grid border-t border-border sm:grid-cols-2">
        <Link
          to="/places/$slug"
          params={{ slug: prev.slug }}
          className="group px-6 py-16 transition-colors duration-500 hover:bg-card md:px-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Previous</p>
          <p className="mt-4 font-display text-4xl italic transition-colors duration-500 group-hover:text-secondary">
            {prev.name}
          </p>
        </Link>
        <Link
          to="/places/$slug"
          params={{ slug: next.slug }}
          className="border-t border-border px-6 py-16 text-right transition-colors duration-500 hover:bg-card sm:border-t-0 sm:border-l md:px-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Next</p>
          <p className="mt-4 font-display text-4xl italic transition-colors duration-500 group-hover:text-secondary">
            {next.name}
          </p>
        </Link>
      </nav>
    </div>
  );
}
