import { placeMeta } from "./geo";

export type Pace = "relaxed" | "balanced" | "active";
export type PlanInput = { places: string[]; start: string; days: number; budget: number; pace: Pace; interests: string[] };
export type PlanDay = { day: number; date: string; title: string; place: string | null };
export type Plan = PlanInput & { id: string; name: string; createdAt: string };

const paceFactor: Record<Pace, number> = { relaxed: 1.3, balanced: 1, active: 0.75 };

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Day-by-day itinerary: arrive and leave through Kathmandu, share the days between places by their suggested stay. */
export function buildItinerary(input: PlanInput): PlanDay[] {
  const days = Math.max(1, Math.floor(input.days));
  const places = input.places.filter((p) => placeMeta[p] && p !== "kathmandu");
  const out: PlanDay[] = [];
  const push = (title: string, place: string | null) => out.push({ day: out.length + 1, date: input.start ? addDays(input.start, out.length) : "", title, place });

  push("Arrive in Kathmandu", "kathmandu");
  if (days === 1) return out;
  const middle = days - 2;
  const wants = places.map((p) => Math.max(1, Math.round((placeMeta[p]?.days ?? 2) * paceFactor[input.pace])));
  const total = wants.reduce((a, b) => a + b, 0);
  // Scale stays to fit; any spare days go to Kathmandu.
  const scale = total > middle ? middle / total : 1;
  let used = 0;
  places.forEach((p, i) => {
    const n = Math.max(scale < 1 ? 0 : 1, Math.floor((wants[i] ?? 1) * scale));
    for (let k = 0; k < n && used < middle; k++, used++) push(k === 0 ? `Travel to ${p}` : `Explore ${p}`, p);
  });
  while (used < middle) { push("Kathmandu Valley — temples and old towns", "kathmandu"); used++; }
  push("Depart from Kathmandu", "kathmandu");
  return out;
}

/** Splits the visitor's own budget by category; no prices are invented. */
export const budgetShares = [
  { key: "Stay", share: 0.3 },
  { key: "Food", share: 0.2 },
  { key: "Transport in Nepal", share: 0.2 },
  { key: "Guides, permits & activities", share: 0.22 },
  { key: "Reserve", share: 0.08 },
];

export function splitBudget(budget: number, days: number) {
  const b = Math.max(0, budget);
  return { perDay: days > 0 ? b / days : 0, parts: budgetShares.map((s) => ({ key: s.key, amount: Math.round(b * s.share) })) };
}
