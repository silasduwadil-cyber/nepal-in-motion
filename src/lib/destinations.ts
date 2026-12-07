import everest from "@/assets/everest.jpg.asset.json";
import annapurna from "@/assets/annapurna.jpg.asset.json";
import lumbini from "@/assets/lumbini.jpg.asset.json";
import mustang from "@/assets/mustang.jpg.asset.json";
import rara from "@/assets/rara.jpg.asset.json";
import langtang from "@/assets/langtang.jpg.asset.json";
import manaslu from "@/assets/manaslu.jpg.asset.json";
import bandipur from "@/assets/bandipur.jpg.asset.json";
import janakpur from "@/assets/janakpur.jpg.asset.json";
import kanchenjunga from "@/assets/kanchenjunga.jpg.asset.json";

export type Destination = {
  slug: string;
  name: string;
  tag: string;
  region: string;
  height: string;
  season: string;
  img: string;
  alt: string;
  lede: string;
  story: string[];
  highlights: string[];
  gettingThere: string;
};

export const destinations: Destination[] = [
  {
    slug: "sagarmatha",
    name: "Sagarmatha",
    tag: "Goddess of the sky",
    region: "Solukhumbu, Sagarmatha National Park",
    height: "8,849 m at the summit",
    season: "Mar – May · Oct – Nov",
    img: everest.url,
    alt: "Everest and Ama Dablam catching first light above a sea of clouds",
    lede: "Sagarmatha is the Nepali name for Everest — the goddess of the sky — and the valley beneath it is Sherpa country.",
    story: [
      "The trail in follows the Dudh Koshi river through rhododendron and birch, over suspension bridges that sway under heavy packs, until the valley opens at Namche Bazaar — a horseshoe of stone houses where traders still meet on Saturdays.",
      "Above the treeline the world turns to grey rock and white ice. Monasteries hold their ground in the wind, butter lamps burn through the cold hours, and the mountains arrive all at once: Ama Dablam's sharp shoulder, Lhotse's wall, and finally the broad back of the highest place on Earth.",
    ],
    highlights: [
      "Namche Bazaar, the Sherpa market town built into a hillside",
      "Tengboche Monastery, the oldest in the valley, under Ama Dablam",
      "Kala Patthar, the dawn viewpoint for Everest itself",
      "Sherpa homes, museums and the work of the Himalayan Trust",
    ],
    gettingThere: "Fly from Kathmandu to Lukla, then walk in over five to six days through the national park.",
  },
  {
    slug: "annapurna",
    name: "Annapurna",
    tag: "Sanctuary of peaks",
    region: "Gandaki, Annapurna Conservation Area",
    height: "8,091 m at the summit",
    season: "Oct – Nov · Mar – Apr",
    img: annapurna.url,
    alt: "Rhododendron forest in the Annapurna region with snow peaks behind",
    lede: "The Annapurna range runs fifty-five kilometres across the Gandaki valley, and the trail into its sanctuary climbs from subtropical forest to a crater of ice.",
    story: [
      "This is the most walkable of the great ranges. Stone-steps rise through villages of terraced fields, past hot springs and Thakali kitchens, and in spring the hillsides burn crimson with rhododendron.",
      "At the head of the valley the walls close in — Machapuchare's fish-tail fin, Annapurna South, Hiunchuli — and the sanctuary opens as a bowl of glacier, silent except for the sound of shifting snow.",
    ],
    highlights: [
      "Poon Hill at sunrise, a full panorama of the western Himalaya",
      "Machapuchare, the closed and sacred fish-tail peak",
      "Ghorepani and Ghandruk, stone villages on the ridge",
      "Thakali kitchens, the region's own style of meal",
    ],
    gettingThere: "Drive from Kathmandu to Pokhara, then on to the trailheads at Naya Pul or Birethanti.",
  },
  {
    slug: "lumbini",
    name: "Lumbini",
    tag: "Birthplace of the Buddha",
    region: "Rupandehi, Lumbini Province",
    height: "618 m above sea level",
    season: "Oct – Mar",
    img: lumbini.url,
    alt: "The Lumbini sacred garden at golden hour with monks walking a brick path",
    lede: "Lumbini is the garden where Siddhartha Gautama was born, and it has been a place of pilgrimage for more than two thousand years.",
    story: [
      "The Sacred Garden is quiet: sal trees, a holy pond, the foundations of an Ashokan pillar raised in the third century BCE, and the Mayadevi temple built over the birth marker.",
      "Around the garden, Buddhist nations have built their own monasteries and temples — Thai, Chinese, Korean, Tibetan, Burmese — so a single walk crosses a hundred architectural traditions, each kept by the people who came to build it.",
    ],
    highlights: [
      "Mayadevi Temple and the marker of the birthplace",
      "The Ashokan pillar, one of the oldest dated monuments in Nepal",
      "Puskarini, the sacred pond beside the garden",
      "Monasteries built by countries from Thailand to Mongolia",
    ],
    gettingThere: "Fly to Gautam Buddha Airport at Bhairahawa, or drive from Kathmandu via Butwal.",
  },
  {
    slug: "mustang",
    name: "Mustang",
    tag: "The lost kingdom",
    region: "Upper Mustang, Gandaki",
    height: "3,840 m at Lo Manthang",
    season: "Mar – Nov",
    img: mustang.url,
    alt: "Ochre cliffs and a whitewashed village in Upper Mustang",
    lede: "Upper Mustang was the Kingdom of Lo, a Tibetan-speaking land that stayed closed to outsiders until 1992.",
    story: [
      "Beyond the Annapurna massif the land turns arid and ochre. Wind-carved cliffs hold hundreds of cave dwellings, some carved a thousand years ago, and the trails between them are no wider than a mule.",
      "Lo Manthang still sits behind a high mud wall, its whitewashed houses clustered around a royal palace and three monasteries. Time here is measured in harvests and festival days, not in seasons of tourists.",
    ],
    highlights: [
      "Lo Manthang, the walled capital of the old kingdom",
      "The cave complexes of Gar Gyek and Chhung Kar",
      "Tashi Lhunpo, the largest monastery in the valley",
      "Ghomiya's hot springs below the cliffs",
    ],
    gettingThere: "Fly from Pokhara to Jomsom, then ride or walk north along the Kali Gandaki to Lo Manthang.",
  },
  {
    slug: "rara",
    name: "Rara",
    tag: "Nepal's deepest lake",
    region: "Mugu, Rara National Park",
    height: "2,972 m above sea level",
    season: "Apr – Jun · Sep – Nov",
    img: rara.url,
    alt: "Rara Lake ringed by pine forest with snow peaks mirrored on the water",
    lede: "Rara is the largest lake in Nepal and the deepest, a sheet of blue water 167 metres down, held inside the country's smallest national park.",
    story: [
      "The lake sits in a fold of the Mahabharat Range, ringed by blue pine and fir. In the still hours before the wind rises, the peaks on the far shore appear whole in the water.",
      "The park is thinly settled and hard to reach, which is why it stays quiet. Red panda and musk deer move through the forest above the waterline, and the villages around the lake keep their own festivals and dialects.",
    ],
    highlights: [
      "The lake's clear blue water at first light",
      "Rara Hill, the viewpoint above the northern shore",
      "Forest home to red panda, musk deer and hundreds of birds",
      "Thakali and Tharu villages on the edge of the park",
    ],
    gettingThere: "Fly from Nepalgunj to Talcha, then walk down to the lake in about two hours.",
  },
  {
    slug: "langtang",
    name: "Langtang",
    tag: "Valley of the glacier",
    region: "Rasuwa, Langtang National Park",
    height: "4,984 m at Kyanjin Ri",
    season: "Mar – May · Oct – Nov",
    img: langtang.url,
    alt: "Yaks grazing in Langtang Valley with prayer flags and snow peaks behind",
    lede: "Langtang Valley lies north of Kathmandu, a green trough of meadow and glacier held under the wall of Langtang Lirung.",
    story: [
      "The walk in is short and steep, climbing through oak and bamboo past Tamang villages where the houses are timber and stone and the yards are full of drying corn.",
      "At the head of the valley, Kyanjin Gompa sits below a glacier that calves into a stream. From the ridge above, the whole valley unfolds — a place that recovered, village by village, after the 2015 earthquake.",
    ],
    highlights: [
      "Kyanjin Gompa, the monastery at the head of the valley",
      "Kyanjin Ri, the ridge viewpoint over the glacier",
      "Tamang villages and their cheese factories",
      "Gosainkunda, the high lake reached from the same park",
    ],
    gettingThere: "Drive from Kathmandu to Syabrubesi, then walk up the valley from there.",
  },
  {
    slug: "manaslu",
    name: "Manaslu",
    tag: "Mountain of the spirit",
    region: "Gorkha, Manaslu Conservation Area",
    height: "8,163 m at the summit",
    season: "Sep – Nov · Apr – May",
    img: manaslu.url,
    alt: "A carved mani wall and rhododendron forest below the Manaslu massif",
    lede: "Manaslu, the mountain of the spirit, is the eighth highest peak on Earth, and the trail that circles it passes villages that have kept their own language and gods.",
    story: [
      "The circuit follows the Budhi Gandaki gorge upstream, through subtropical forest into a land of stone houses and long mani walls carved with prayers. The villages are Tibetan-descended, and the rhythm of the day is set by herding and prayer.",
      "Above Samdo the valley narrows toward Larkya La, a high pass of ice and scree. Crossing it is the hinge of the walk: on the far side, the land opens toward the Annapurna ranges.",
    ],
    highlights: [
      "Samdo, one of the highest year-round villages in Nepal",
      "Larkya La, the ice pass at the top of the circuit",
      "Punggen Gompa and the mani walls along the gorge",
      "Tibetan-descended villages with their own festivals",
    ],
    gettingThere: "Drive from Kathmandu to the trailhead at Soti Khola, then walk upstream along the Budhi Gandaki.",
  },
  {
    slug: "bandipur",
    name: "Bandipur",
    tag: "A hill town in time",
    region: "Tanahun, Gandaki",
    height: "1,030 m above sea level",
    season: "Oct – Apr",
    img: bandipur.url,
    alt: "The stone streets and slate roofs of Bandipur's Newari old town at dusk",
    lede: "Bandipur is a Newari hill town that was left off the highway's main line, and its cobbled streets, brick houses and slate roofs have stayed largely as they were.",
    story: [
      "The town is walked, not driven: a single cobbled street runs the length of the ridge, opening into small squares where temples, wells and rest-houses still hold their old uses.",
      "From Tundikhel, the flat grassy ground above the town, the view runs the length of the valley to the Manaslu range. In the evening the lamps come on one street at a time.",
    ],
    highlights: [
      "Tundikhel, the ridge-top meadow above the town",
      "The cobbled main street and its Newari houses",
      "Siddi Binda, the spring shrine below the old town",
      "Sunset over the Manaslu range",
    ],
    gettingThere: "Drive from Kathmandu or Pokhara along the Prithvi Highway, then walk up from the highway.",
  },
  {
    slug: "janakpur",
    name: "Janakpur",
    tag: "City of Sita",
    region: "Dhanusha, Madhesh",
    height: "76 m above sea level",
    season: "Oct – Mar",
    img: janakpur.url,
    alt: "The gilded domes and carved pillars of Janaki Mandir in Janakpur",
    lede: "Janakpur is the city of Sita, the bride of Rama in the Ramayana, and it is one of the most quietly beautiful places in the Terai.",
    story: [
      "Janaki Mandir rises in white marble and gold, its halls inlaid with stained glass and its courtyards filled with pilgrims. The temple marks the spot where, by tradition, Sita was found as a child in a furrow.",
      "The city keeps the Ramayana as living practice — songs, marriages, and the Vivah Panchami ceremony each autumn — and its women still paint Mithila pictures of fish, parrots and lotuses on paper and wall.",
    ],
    highlights: [
      "Janaki Mandir and its stained-glass halls",
      "Sita Kund, the sacred pond at the centre of the city",
      "Ramayana Janaki Museum, the epic in art and object",
      "Mithila painting, made and sold in the old town",
    ],
    gettingThere: "Fly from Kathmandu to Janakpur, or cross from the Indian border at Jaynagar.",
  },
  {
    slug: "kanchenjunga",
    name: "Kanchenjunga",
    tag: "Five treasures of snow",
    region: "Taplejung, Kanchenjunga Conservation Area",
    height: "8,586 m at the summit",
    season: "Apr – May · Sep – Nov",
    img: kanchenjunga.url,
    alt: "The great pyramid of Kanchenjunga at sunrise above a sea of clouds",
    lede: "Kanchenjunga, the third highest mountain on Earth, is the five treasures of snow — and the eastern valley that holds it is the least visited of Nepal's great trekking regions.",
    story: [
      "The walk in takes days, climbing the Arun and Ghunsa valleys through forest and rhododendron into a high country of glacier and wind. Villages are small and far apart, and the mountains keep their distance for a long time before they arrive.",
      "The mountain itself is a long wall of ice with five summits, and it is sacred to the people who live beneath it. Trekkers walk around its feet, never toward its top, and the silence of the upper valley is the point of the journey.",
    ],
    highlights: [
      "The north and south base camps beneath the five summits",
      "Ghunsa, a village of timber houses at 3,400 m",
      "The Mirgin La pass and its view across the range",
      "Yalung Glacier, seen from the western side of the circuit",
    ],
    gettingThere: "Fly to Bhadrapur or Taplejung, then walk in for several days up the Ghunsa valley.",
  },
];

export function getDestination(slug: string | undefined): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
