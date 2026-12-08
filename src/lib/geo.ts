export type Province = "Koshi" | "Madhesh" | "Bagmati" | "Gandaki" | "Lumbini" | "Karnali" | "Sudurpashchim";
export type Category = "Mountains" | "Heritage" | "Lakes" | "Wildlife" | "Pilgrimage" | "Villages";

export type PlaceMeta = {
  lat: number;
  lng: number;
  province: Province;
  category: Category;
  activities: string[];
  /** Suggested number of days to spend, used by the travel planner. */
  days: number;
  /** Rough altitude for sorting, in metres. */
  altitude: number;
  recommendation: string;
};

export const provinces: { name: Province; capital: string; bounds: [[number, number], [number, number]] }[] = [
  { name: "Koshi", capital: "Biratnagar", bounds: [[26.4, 86.4], [28.2, 88.2]] },
  { name: "Madhesh", capital: "Janakpur", bounds: [[26.3, 84.6], [27.3, 87.0]] },
  { name: "Bagmati", capital: "Hetauda", bounds: [[27.1, 84.3], [28.4, 86.6]] },
  { name: "Gandaki", capital: "Pokhara", bounds: [[27.6, 83.3], [29.4, 85.0]] },
  { name: "Lumbini", capital: "Deukhuri", bounds: [[27.3, 81.6], [28.7, 84.0]] },
  { name: "Karnali", capital: "Birendranagar", bounds: [[28.3, 81.4], [30.2, 83.5]] },
  { name: "Sudurpashchim", capital: "Godawari", bounds: [[28.4, 80.0], [30.4, 81.9]] },
];

export const placeMeta: Record<string, PlaceMeta> = {
  sagarmatha: { lat: 27.805, lng: 86.713, province: "Koshi", category: "Mountains", activities: ["Trekking", "Monasteries", "Mountain flights"], days: 12, altitude: 3440, recommendation: "Allow acclimatisation days at Namche and Dingboche." },
  annapurna: { lat: 28.53, lng: 83.878, province: "Gandaki", category: "Mountains", activities: ["Trekking", "Hot springs", "Village stays"], days: 9, altitude: 4130, recommendation: "Teahouses are plentiful; book ahead in October." },
  lumbini: { lat: 27.469, lng: 83.276, province: "Lumbini", category: "Pilgrimage", activities: ["Monastic zone", "Cycling", "Meditation"], days: 2, altitude: 150, recommendation: "Hire a bicycle to cover the long monastic zone." },
  mustang: { lat: 29.181, lng: 83.958, province: "Gandaki", category: "Villages", activities: ["Trekking", "Jeep journeys", "Cave monasteries"], days: 10, altitude: 3840, recommendation: "Upper Mustang needs a restricted-area permit and a licensed guide." },
  rara: { lat: 29.527, lng: 82.083, province: "Karnali", category: "Lakes", activities: ["Lake walks", "Birdwatching", "Camping"], days: 4, altitude: 2990, recommendation: "Flights to Talcha are weather-dependent; keep spare days." },
  langtang: { lat: 28.213, lng: 85.562, province: "Bagmati", category: "Mountains", activities: ["Trekking", "Cheese factories", "Tamang homestays"], days: 7, altitude: 3430, recommendation: "Closest major trek to Kathmandu — no flight needed." },
  manaslu: { lat: 28.585, lng: 84.64, province: "Gandaki", category: "Mountains", activities: ["Trekking", "Monasteries", "High passes"], days: 14, altitude: 3530, recommendation: "Restricted area: a licensed guide and at least two trekkers are required." },
  bandipur: { lat: 27.938, lng: 84.408, province: "Gandaki", category: "Villages", activities: ["Heritage walks", "Caves", "Sunrise views"], days: 2, altitude: 1030, recommendation: "An easy stop between Kathmandu and Pokhara." },
  janakpur: { lat: 26.729, lng: 85.925, province: "Madhesh", category: "Pilgrimage", activities: ["Temples", "Mithila art", "Festivals"], days: 2, altitude: 75, recommendation: "Visit during Vivah Panchami for the full spectacle." },
  kanchenjunga: { lat: 27.661, lng: 87.932, province: "Koshi", category: "Mountains", activities: ["Remote trekking", "Camping", "Glaciers"], days: 20, altitude: 3410, recommendation: "Restricted area; one of Nepal's most remote treks." },
  kathmandu: { lat: 27.704, lng: 85.32, province: "Bagmati", category: "Heritage", activities: ["Temples", "Craft workshops", "Food walks"], days: 3, altitude: 1400, recommendation: "Spread the three Durbar Squares over separate mornings." },
  pokhara: { lat: 28.209, lng: 83.959, province: "Gandaki", category: "Lakes", activities: ["Paragliding", "Boating", "Sunrise hikes"], days: 3, altitude: 820, recommendation: "Head up to Sarangkot before dawn for clear mountain views." },
  chitwan: { lat: 27.578, lng: 84.497, province: "Bagmati", category: "Wildlife", activities: ["Jungle walks", "Canoeing", "Birdwatching"], days: 3, altitude: 150, recommendation: "Go with licensed naturalist guides; mornings are best for wildlife." },
};

export type Gem = { name: string; province: Province; lat: number; lng: number; text: string };

export const hiddenGems: Gem[] = [
  { name: "Khaptad", province: "Sudurpashchim", lat: 29.38, lng: 81.13, text: "Rolling high meadows of a national park where the hermit Khaptad Baba meditated for decades." },
  { name: "Bardiya", province: "Lumbini", lat: 28.39, lng: 81.5, text: "Nepal's largest lowland national park, quieter than Chitwan and known for tiger sightings." },
  { name: "Tansen", province: "Lumbini", lat: 27.867, lng: 83.547, text: "A Newar hill town of cobbled lanes, famous for dhaka weaving and karuwa brass pots." },
  { name: "Ilam", province: "Koshi", lat: 26.91, lng: 87.926, text: "Rolling tea gardens on the far-eastern hills, with views to Kanchenjunga." },
  { name: "Tsum Valley", province: "Gandaki", lat: 28.53, lng: 85.03, text: "A sacred hidden valley off the Manaslu trail, opened to visitors only in 2008." },
  { name: "Dolpo", province: "Karnali", lat: 29.03, lng: 82.92, text: "Shey Phoksundo, a turquoise lake among some of the last Bön villages on Earth." },
];

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = (x: number) => (x * Math.PI) / 180;
  const dLat = r(b.lat - a.lat);
  const dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}
