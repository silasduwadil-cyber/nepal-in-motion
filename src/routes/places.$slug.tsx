import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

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
        const y = Math.min(window.scrollY, 1200) * 0.18;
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

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled(offset = 80) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.4em] text-secondary">{children}</p>;
}

function PlacePage() {
  const { slug } = Route.useParams();
  const place = getDestination(slug);
  if (!place) throw notFound();

  const imgRef = useRef<HTMLImageElement>(null);
  useDrift(imgRef);
  useReveal();

  const i = destinations.findIndex((d) => d.slug === place.slug);
  const prev = destinations[(i - 1 + destinations.length) % destinations.length] ?? place;
  const next = destinations[(i + 1) % destinations.length] ?? place;
  const number = String(i + 1).padStart(2, "0");

  const facts: [string, string][] = [
    ["Region", place.region],
    ["Height", place.height],
    ["Best time", place.season],
    ["Languages", place.language],
  ];

  const scrolled = useScrolled();

  return (
    <div className="bg-background text-foreground">
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-[background-color,backdrop-filter,mix-blend-mode] duration-500 md:px-12 ${
          scrolled ? "bg-background/85 backdrop-blur-sm" : "mix-blend-difference"
        }`}
      >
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
          <div className="mb-8 flex items-center gap-6">
            <span className="font-display text-xl text-primary">{number}</span>
            <span className="h-px w-24 bg-border" />
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">{place.tag}</p>
          </div>
          <h1 className="font-display text-[clamp(3rem,11vw,11rem)] font-light leading-[0.88]">{place.name}</h1>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{place.lede}</p>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-40">
        <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-24">
          <dl className="reveal space-y-10 border-t border-border pt-8">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-[0.3em] text-secondary">{k}</dt>
                <dd className="mt-3 font-display text-2xl font-light leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="reveal space-y-8">
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-tight">{place.story[0]}</p>
            {place.story.slice(1).map((p) => (
              <p key={p} className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-6 py-24 md:px-12 md:py-40">
        <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-24">
          <div className="reveal md:sticky md:top-32 md:self-start">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={place.gallery[0]?.img}
                alt={place.gallery[0]?.alt ?? place.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm italic text-muted-foreground">{place.gallery[0]?.caption}</p>
            <dl className="mt-12 space-y-8 border-t border-border pt-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-secondary">Languages</dt>
                <dd className="mt-2 font-display text-2xl font-light">{place.language}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-secondary">Best time</dt>
                <dd className="mt-2 font-display text-2xl font-light">{place.season}</dd>
              </div>
            </dl>
          </div>
          <div className="reveal">
            <SectionLabel>The people</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-light leading-tight md:text-7xl">
              How it is <em className="text-secondary">lived</em>
            </h2>
            <ul className="mt-14 space-y-12">
              {place.culture.map((c, n) => (
                <li key={c.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-t border-border pt-8">
                  <span className="font-display text-xl text-primary">{String(n + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-3xl font-light">{c.title}</h3>
                    <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-40">
        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <figure className="reveal">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={place.gallery[1]?.img}
                alt={place.gallery[1]?.alt ?? place.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm italic text-muted-foreground">{place.gallery[1]?.caption}</figcaption>
          </figure>
          <figure className="reveal md:mt-32">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={place.img}
                alt={place.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm italic text-muted-foreground">{place.alt}</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-border px-6 py-24 md:px-12 md:py-32">
        <SectionLabel>Through the year</SectionLabel>
        <h2 className="reveal mt-6 font-display text-5xl font-light md:text-7xl">
          Days the valley <em className="text-secondary">keeps</em>
        </h2>
        <ul className="mt-16 border-t border-border">
          {place.festivals.map((f) => (
            <li
              key={f.name}
              className="reveal grid gap-4 border-b border-border py-8 transition-colors duration-500 hover:bg-card md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] md:items-baseline md:gap-10"
            >
              <p className="font-display text-3xl font-light">{f.name}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-secondary">{f.when}</p>
              <p className="leading-relaxed text-muted-foreground">{f.what}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <div className="reveal">
            <SectionLabel>At the table</SectionLabel>
            <ul className="mt-10 space-y-6">
              {place.tastes.map((t) => (
                <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border pb-6">
                  <span className="text-primary">✦</span>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <SectionLabel>What to look for</SectionLabel>
            <ul className="mt-10 space-y-6">
              {place.highlights.map((h) => (
                <li key={h} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border pb-6">
                  <span className="text-primary">✦</span>
                  <span className="text-muted-foreground">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-card px-6 py-24 md:px-12 md:py-32">
        <SectionLabel>Getting there</SectionLabel>
        <p className="mt-8 max-w-4xl font-display text-[clamp(1.8rem,3.4vw,3rem)] font-light leading-snug">
          {place.gettingThere}
        </p>
        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted-foreground">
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
