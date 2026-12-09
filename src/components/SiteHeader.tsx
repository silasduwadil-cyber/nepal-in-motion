import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { destinations } from "@/lib/destinations";


export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={`flex items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 md:px-8 ${
          solid || open
            ? "border-border/70 bg-background/45 shadow-lg shadow-background/10 backdrop-blur-xl"
            : "border-transparent bg-background/10 backdrop-blur-sm"
        }`}
      >
        <Link to="/" onClick={close} className="font-display text-2xl tracking-[0.3em] text-foreground">
          NEPAL
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-10 text-xs uppercase tracking-[0.25em] md:flex">
          <div className="group relative">
            <Link to="/" hash="places" className="py-2 transition-colors hover:text-secondary">Places ▾</Link>
            <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="max-h-[70vh] overflow-auto rounded-lg border border-border/70 bg-popover/70 py-2 shadow-xl shadow-background/20 backdrop-blur-xl">
                {destinations.map((d) => (
                  <li key={d.slug}>
                    <Link to="/places/$slug" params={{ slug: d.slug }} className="block px-5 py-2 normal-case tracking-normal text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" activeProps={{ className: "text-secondary" }}>
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link to="/explore" className="transition-colors hover:text-secondary">Explore</Link>
          <Link to="/treks" className="transition-colors hover:text-secondary">Treks</Link>
          <Link to="/seasons" className="transition-colors hover:text-secondary">Seasons</Link>
          <Link to="/" hash="travel" className="transition-colors hover:text-secondary">Travel well</Link>
        </nav>
        <button type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} className="text-xs uppercase tracking-[0.25em] md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="mt-2 max-h-[80vh] overflow-auto rounded-2xl border border-border/70 bg-background/70 px-6 pb-8 shadow-xl shadow-background/20 backdrop-blur-xl md:hidden">
          <ul className="space-y-4 border-t border-border pt-6 font-display text-3xl font-light">
            <li><Link to="/explore" onClick={close}>Explore</Link></li>
            <li><Link to="/treks" onClick={close}>Treks</Link></li>
            <li><Link to="/seasons" onClick={close}>Seasons</Link></li>
            <li><Link to="/" hash="travel" onClick={close}>Travel well</Link></li>
          </ul>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-secondary">All places</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            {destinations.map((d) => (
              <li key={d.slug}><Link to="/places/$slug" params={{ slug: d.slug }} onClick={close}>{d.name}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
