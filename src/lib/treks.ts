import everest from "@/assets/everest.jpg.asset.json";
import annapurna from "@/assets/annapurna.jpg.asset.json";
import langtang from "@/assets/langtang.jpg.asset.json";
import manaslu from "@/assets/manaslu.jpg.asset.json";
import annapurnaDetail from "@/assets/annapurna-detail.jpg.asset.json";

export type Trek = {
  slug: string;
  name: string;
  img: string;
  alt: string;
  days: string;
  maxAltitude: string;
  grade: "Moderate" | "Challenging" | "Strenuous";
  start: string;
  permits: string;
  season: string;
  lede: string;
  route: string[];
  place?: string;
};

export const treks: Trek[] = [
  {
    slug: "everest-base-camp", name: "Everest Base Camp", img: everest.url, alt: "Everest and Ama Dablam above the clouds",
    days: "12–14 days", maxAltitude: "5,364 m (Kala Patthar 5,644 m)", grade: "Challenging", start: "Lukla",
    permits: "Sagarmatha National Park entry permit and the Khumbu Pasang Lhamu rural municipality permit",
    season: "Mar – May · Oct – Nov", place: "sagarmatha",
    lede: "The classic walk to the foot of the world's highest mountain, through Sherpa villages and monasteries.",
    route: ["Fly to Lukla, walk to Phakding", "Namche Bazaar, with an acclimatisation day", "Tengboche Monastery", "Dingboche, with an acclimatisation day", "Lobuche and Gorak Shep", "Everest Base Camp and Kala Patthar at dawn", "Return down the valley to Lukla"],
  },
  {
    slug: "annapurna-circuit", name: "Annapurna Circuit", img: annapurnaDetail.url, alt: "Trail in the Annapurna region",
    days: "12–18 days", maxAltitude: "5,416 m at Thorong La", grade: "Challenging", start: "Besisahar",
    permits: "Annapurna Conservation Area Permit (ACAP)", season: "Oct – Nov · Mar – Apr", place: "annapurna",
    lede: "A loop around the Annapurna massif, from rice terraces to the high desert of Manang and Mustang.",
    route: ["Drive to Besisahar and up the Marsyangdi valley", "Chame and the Paungda Danda rock face", "Manang, with an acclimatisation day", "Yak Kharka and Thorong Phedi", "Cross Thorong La to Muktinath", "Down the Kali Gandaki to Jomsom", "Fly or drive to Pokhara"],
  },
  {
    slug: "langtang-valley", name: "Langtang Valley", img: langtang.url, alt: "Langtang valley beneath snow peaks",
    days: "7–8 days", maxAltitude: "4,984 m at Tserko Ri", grade: "Moderate", start: "Syabrubesi",
    permits: "Langtang National Park entry permit", season: "Mar – May · Oct – Nov", place: "langtang",
    lede: "A short drive from Kathmandu into a glacial valley of Tamang villages and yak pastures.",
    route: ["Drive to Syabrubesi", "Lama Hotel through the forest", "Langtang village, rebuilt after 2015", "Kyanjin Gompa and the cheese factory", "Tserko Ri or Kyanjin Ri viewpoint", "Return to Syabrubesi"],
  },
  {
    slug: "manaslu-circuit", name: "Manaslu Circuit", img: manaslu.url, alt: "Manaslu peak above the Budhi Gandaki",
    days: "14–16 days", maxAltitude: "5,106 m at Larkya La", grade: "Strenuous", start: "Soti Khola / Machha Khola",
    permits: "Manaslu Restricted Area Permit, MCAP and ACAP; licensed guide required", season: "Sep – Nov · Apr – May", place: "manaslu",
    lede: "A wilder circuit around the world's eighth-highest peak, through Tibetan-influenced Nubri villages.",
    route: ["Drive to Machha Khola", "Up the Budhi Gandaki gorge to Deng", "Namrung and Lho", "Samagaun, with an acclimatisation day", "Samdo and Dharamsala", "Cross Larkya La to Bimthang", "Down to Dharapani and drive out"],
  },
  {
    slug: "mardi-himal", name: "Mardi Himal", img: annapurna.url, alt: "Rhododendron forest in the Annapurna foothills",
    days: "4–7 days", maxAltitude: "about 4,500 m at Mardi Himal Base Camp", grade: "Moderate", start: "Kande or Dhampus, near Pokhara",
    permits: "Annapurna Conservation Area Permit (ACAP)", season: "Oct – Nov · Mar – Apr", place: "pokhara",
    lede: "A short ridge walk from Pokhara with close views of Machapuchare's fishtail summit.",
    route: ["Drive to Kande, walk to Australian Camp", "Forest Camp through rhododendron", "Low Camp and High Camp", "Mardi Himal Base Camp viewpoint at dawn", "Descend to Siding and drive to Pokhara"],
  },
];

export const getTrek = (slug: string) => treks.find((t) => t.slug === slug);
