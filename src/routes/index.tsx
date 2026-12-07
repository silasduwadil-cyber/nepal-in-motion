import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { destinations } from "@/lib/destinations";
import everest from "@/assets/everest.jpg.asset.json";
import boudha from "@/assets/boudha.jpg.asset.json";
import pokhara from "@/assets/pokhara.jpg.asset.json";
import chitwan from "@/assets/chitwan.jpg.asset.json";
import annapurna from "@/assets/annapurna.jpg.asset.json";
import bhaktapur from "@/assets/bhaktapur.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nepal — Where the Earth Touches the Sky" },
      { name: "description", content: "Journey through the Himalaya, Kathmandu's living temples, Pokhara's lakes and Chitwan's jungles." },
      { property: "og:title", content: "Nepal — Where the Earth Touches the Sky" },
      { property: "og:description", content: "Journey through the Himalaya, living temples, lakes and jungles of Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const places = [
  { n: "01", name: "Kathmandu Valley", tag: "Living heritage", img: boudha.url, text: "Seven UNESCO monument zones in one valley. Butter lamps flicker at Boudhanath as pilgrims circle clockwise at dusk." },
  { n: "02", name: "Pokhara", tag: "Lakes & peaks", img: pokhara.url, text: "Glass-still Phewa Lake mirrors Machapuchare at dawn — the gentle gateway to the Annapurna range." },
  { n: "03", name: "Chitwan", tag: "Wild Terai", img: chitwan.url, text: "Mist-soft grasslands home to the one-horned rhinoceros, hundreds of bird species and Tharu culture." },
  { n: "04", name: "Bhaktapur", tag: "City of devotees", img: bhaktapur.url, text: "Five-tiered pagodas, carved Newari windows and courtyards where potters still shape clay by hand." },
];

const seasons = [
  { s: "Autumn", m: "Oct – Nov", d: "Crystal skies and the classic trekking season." },
  { s: "Winter", m: "Dec – Feb", d: "Quiet trails, crisp views, mild valleys." },
  { s: "Spring", m: "Mar – May", d: "Rhododendron forests burst into crimson." },
  { s: "Monsoon", m: "Jun – Aug", d: "Emerald hills, festivals, rain-shadow Mustang." },
];

function useSmooth() {
  useEffect(() => {
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    const loop = (t: number) => {
      lenis?.raf(t);
      const vh = window.innerHeight;
      for (const el of par) {
        const r = el.parentElement?.getBoundingClientRect();
        if (!r || r.bottom < 0 || r.top > vh) continue;
        const sp = Number(el.dataset["speed"] ?? 0);
        el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * sp).toFixed(2)}px, 0) scale(1.15)`;
      }
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) {
      void import("lenis").then(({ default: Lenis }) => {
        lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      });
      raf = requestAnimationFrame(loop);
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); io.disconnect(); };
  }, []);
}

function Parallax({ src, alt, speed = -0.15, eager = false }: { src: string; alt: string; speed?: number; eager?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        data-speed={speed}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="h-full w-full scale-[1.15] object-cover will-change-transform"
      />
    </div>
  );
}

function Index() {
  useSmooth();
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference md:px-12">
        <a href="#top" className="font-display text-2xl tracking-[0.3em]">NEPAL</a>
        <nav className="hidden gap-10 text-xs uppercase tracking-[0.25em] md:flex">
          <a href="#places">Places</a><a href="#trek">Trek</a><a href="#seasons">Seasons</a><a href="#travel">Travel well</a>
        </nav>
      </header>

      <section id="top" className="relative h-[100svh] min-h-[640px]">
        <Parallax src={everest.url} alt="Everest and Ama Dablam at sunrise above the clouds" speed={0.25} eager />
        <div className="absolute inset-0 bg-shade" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-12">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-secondary">Naturally Nepal · Once is not enough</p>
          <h1 className="font-display text-[clamp(3.5rem,11vw,11rem)] font-light leading-[0.9]">
            <span className="block overflow-hidden"><span className="block animate-rise">Where the earth</span></span>
            <span className="block overflow-hidden"><span className="block animate-rise italic text-secondary [animation-delay:150ms]">touches the sky</span></span>
          </h1>
          <div className="mt-10 grid max-w-5xl gap-6 text-sm text-muted-foreground sm:grid-cols-3">
            <p>Eight of the world's fourteen 8,000-metre peaks.</p>
            <p>Birthplace of the Buddha at Lumbini.</p>
            <p>From jungle at 70 m to Everest at 8,849 m.</p>
          </div>
        </div>
      </section>

      <div className="marquee overflow-hidden border-y border-border py-6">
        <div className="flex w-max animate-marquee gap-16 font-display text-4xl italic text-muted-foreground">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-16" aria-hidden={k === 1}>
              {destinations.map((d) => (
                <span key={d.slug} className="flex items-center gap-16">
                  <Link
                    to="/places/$slug"
                    params={{ slug: d.slug }}
                    tabIndex={k === 1 ? -1 : undefined}
                    className="underline-offset-8 transition-colors duration-300 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline focus-visible:outline-none"
                  >
                    {d.name}
                  </Link>
                  <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="px-6 py-32 md:px-12 md:py-48">
        <div className="reveal mx-auto max-w-5xl text-center">
          <p className="mb-8 text-xs uppercase tracking-[0.4em] text-secondary">Namaste</p>
          <p className="font-display text-[clamp(2rem,4.5vw,4rem)] font-light leading-tight">
            A small country holding the <em className="text-secondary">highest mountains</em> on Earth, a hundred living cultures, and a welcome that begins with folded hands.
          </p>
        </div>
      </section>

      <section id="places" className="px-6 pb-32 md:px-12">
        <div className="mb-20 flex items-end justify-between gap-8 border-b border-border pb-8">
          <h2 className="font-display text-6xl font-light md:text-8xl">Places</h2>
          <p className="max-w-xs text-sm text-muted-foreground">Four journeys into the heart of Nepal — temples, lakes, jungle and craft.</p>
        </div>
        <div className="grid gap-x-12 gap-y-32 md:grid-cols-2">
          {places.map((p, i) => (
            <article key={p.name} className={`reveal group ${i % 2 ? "md:mt-48" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <Parallax src={p.img} alt={p.name} speed={-0.08} />
                <span className="absolute left-5 top-5 z-10 text-xs uppercase tracking-[0.3em]">{p.tag}</span>
              </div>
              <div className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] gap-6">
                <span className="font-display text-xl text-primary">{p.n}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-4xl md:text-5xl">{p.name}</h3>
                  <p className="mt-4 max-w-md text-muted-foreground">{p.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="trek" className="relative h-[110vh] min-h-[700px]">
        <Parallax src={annapurna.url} alt="Trekkers among rhododendrons in the Annapurna region" speed={-0.2} />
        <div className="absolute inset-0 bg-shade" />
        <div className="relative z-10 flex h-full items-end px-6 pb-24 md:px-12">
          <div className="reveal grid w-full gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-light leading-[0.9]">Walk the<br /><em className="text-secondary">Himalaya</em></h2>
            <div className="grid grid-cols-2 gap-8 self-end text-sm">
              {[["Everest Base Camp", "12–14 days · 5,364 m"], ["Annapurna Base Camp", "7–11 days · 4,130 m"], ["Poon Hill", "4–5 days · 3,210 m"], ["Langtang Valley", "7–8 days · 4,984 m"]].map(([t, d]) => (
                <div key={t} className="border-t border-border pt-4">
                  <p className="font-display text-2xl">{t}</p>
                  <p className="mt-1 text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="seasons" className="px-6 py-32 md:px-12 md:py-48">
        <h2 className="reveal mb-20 font-display text-6xl font-light md:text-8xl">Seasons</h2>
        <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s, i) => (
            <div key={s.s} className="reveal border-b border-border py-10 transition-colors duration-500 hover:bg-card sm:px-6 lg:border-b-0 lg:border-r" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="text-xs uppercase tracking-[0.3em] text-secondary">{s.m}</p>
              <p className="mt-6 font-display text-5xl">{s.s}</p>
              <p className="mt-4 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">Seasons shift year to year — check current forecasts and trail reports before you go.</p>
      </section>

      <section id="travel" className="bg-card px-6 py-32 md:px-12 md:py-40">
        <div className="grid gap-16 md:grid-cols-2">
          <h2 className="reveal font-display text-5xl font-light leading-tight md:text-7xl">Travel <em className="text-secondary">gently</em>, return often.</h2>
          <ul className="reveal space-y-6 text-muted-foreground">
            {["Walk clockwise around stupas and remove shoes in temples.", "Ask before photographing people or ceremonies.", "Hire licensed local guides and porters, paid and equipped fairly.", "Carry out your waste and refuse single-use plastic.", "Ascend slowly, and carry insurance that covers evacuation.", "Check permits and visa rules on official Nepal Tourism Board and Immigration sites."].map((t) => (
              <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border pb-6"><span className="text-primary">✦</span><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="px-6 py-24 md:px-12">
        <p className="font-display text-[clamp(4rem,16vw,16rem)] font-light leading-none tracking-tight">Namaste<span className="text-primary">.</span></p>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs uppercase tracking-[0.25em] text-muted-foreground sm:flex-row">
          <span>Federal Democratic Republic of Nepal</span>
          <a href="https://ntb.gov.np" target="_blank" rel="noreferrer" className="hover:text-secondary">Nepal Tourism Board ↗</a>
        </div>
      </footer>
    </div>
  );
}
