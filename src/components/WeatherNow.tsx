import { useQuery } from "@tanstack/react-query";
import { placeMeta } from "@/lib/geo";

type Current = { temperature_2m: number; wind_speed_10m: number };

export function WeatherNow({ slug }: { slug: string }) {
  const meta = placeMeta[slug];
  const q = useQuery({
    queryKey: ["weather", slug],
    enabled: !!meta,
    staleTime: 15 * 60_000,
    queryFn: async () => {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${meta?.lat}&longitude=${meta?.lng}&current=temperature_2m,wind_speed_10m`);
      if (!r.ok) throw new Error(String(r.status));
      return ((await r.json()) as { current: Current }).current;
    },
  });
  if (!meta) return null;
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-secondary">Weather now</p>
      <p className="mt-3 font-display text-2xl font-light">
        {q.isPending ? "Loading…" : q.isError ? "Weather unavailable right now" : `${Math.round(q.data.temperature_2m)}°C · wind ${Math.round(q.data.wind_speed_10m)} km/h`}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">Live from Open-Meteo</p>
    </div>
  );
}
