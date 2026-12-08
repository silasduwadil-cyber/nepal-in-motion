import { useList } from "@/hooks/use-stored";

export function SaveButtons({ slug }: { slug: string }) {
  const fav = useList("nepal:favourites");
  const bucket = useList("nepal:bucket");
  const cls = "rounded-sm border border-border px-4 py-2 text-xs uppercase tracking-[0.25em] transition-colors hover:border-secondary hover:text-secondary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground";
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" aria-pressed={fav.has(slug)} onClick={() => fav.toggle(slug)} className={cls}>
        {fav.has(slug) ? "♥ Favourite" : "♡ Add to favourites"}
      </button>
      <button type="button" aria-pressed={bucket.has(slug)} onClick={() => bucket.toggle(slug)} className={cls}>
        {bucket.has(slug) ? "✓ On bucket list" : "+ Bucket list"}
      </button>
    </div>
  );
}
