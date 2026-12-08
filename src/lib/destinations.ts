import pokharaHero from "@/assets/pokhara.jpg.asset.json";
import chitwanHero from "@/assets/chitwan.jpg.asset.json";
import boudha from "@/assets/boudha.jpg.asset.json";
import bhaktapur from "@/assets/bhaktapur.jpg.asset.json";
import pokharaCulture from "@/assets/pokhara-culture.jpg.asset.json";
import chitwanCulture from "@/assets/chitwan-culture.jpg.asset.json";
import chitwanDetail from "@/assets/chitwan-detail.jpg.asset.json";
import kathmanduDetail from "@/assets/kathmandu-detail.jpg.asset.json";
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

import sagarmathaCulture from "@/assets/sagarmatha-culture.jpg.asset.json";
import sagarmathaDetail from "@/assets/sagarmatha-detail.jpg.asset.json";
import annapurnaCulture from "@/assets/annapurna-culture.jpg.asset.json";
import annapurnaDetail from "@/assets/annapurna-detail.jpg.asset.json";
import lumbiniCulture from "@/assets/lumbini-culture.jpg.asset.json";
import lumbiniDetail from "@/assets/lumbini-detail.jpg.asset.json";
import mustangCulture from "@/assets/mustang-culture.jpg.asset.json";
import mustangDetail from "@/assets/mustang-detail.jpg.asset.json";
import raraCulture from "@/assets/rara-culture.jpg.asset.json";
import raraDetail from "@/assets/rara-detail.jpg.asset.json";
import langtangCulture from "@/assets/langtang-culture.jpg.asset.json";
import langtangDetail from "@/assets/langtang-detail.jpg.asset.json";
import manasluCulture from "@/assets/manaslu-culture.jpg.asset.json";
import manasluDetail from "@/assets/manaslu-detail.jpg.asset.json";
import bandipurCulture from "@/assets/bandipur-culture.jpg.asset.json";
import bandipurDetail from "@/assets/bandipur-detail.jpg.asset.json";
import janakpurCulture from "@/assets/janakpur-culture.jpg.asset.json";
import janakpurDetail from "@/assets/janakpur-detail.jpg.asset.json";
import kanchenjungaCulture from "@/assets/kanchenjunga-culture.jpg.asset.json";
import kanchenjungaDetail from "@/assets/kanchenjunga-detail.jpg.asset.json";

export type Festival = { name: string; when: string; what: string };
export type GalleryImage = { img: string; alt: string; caption: string };

export type Destination = {
  slug: string;
  name: string;
  tag: string;
  region: string;
  height: string;
  season: string;
  language: string;
  img: string;
  alt: string;
  lede: string;
  story: string[];
  culture: { title: string; body: string }[];
  festivals: Festival[];
  tastes: string[];
  highlights: string[];
  gettingThere: string;
  gallery: GalleryImage[];
};

export const destinations: Destination[] = [
  {
    slug: "sagarmatha",
    name: "Sagarmatha",
    tag: "Goddess of the sky",
    region: "Solukhumbu, Sagarmatha National Park",
    height: "8,849 m at the summit",
    season: "Mar – May · Oct – Nov",
    language: "Sherpa and Nepali",
    img: everest.url,
    alt: "Everest and Ama Dablam catching first light above a sea of clouds",
    lede: "Sagarmatha is the Nepali name for Everest — the goddess of the sky — and the valley beneath it has been Sherpa country for nine hundred years.",
    story: [
      "The trail in follows the Dudh Koshi through rhododendron and birch, over suspension bridges that sway under heavy packs, until the valley opens at Namche Bazaar — a horseshoe of stone houses where traders still meet on Saturday mornings.",
      "Above the treeline the world turns to grey rock and white ice. Monasteries hold their ground in the wind, butter lamps burn through the cold hours, and the mountains arrive all at once: Ama Dablam's sharp shoulder, Lhotse's wall, and finally the broad back of the highest place on Earth.",
    ],
    culture: [
      {
        title: "Sherpa homes",
        body: "Houses are stone, plastered and whitewashed, with a flat roof for drying potatoes and barley. Inside, a wooden shelf holds the butter lamps and the family's prayer books.",
      },
      {
        title: "Tengboche Monastery",
        body: "Founded in 1916, it is the oldest Nyingma monastery in the Khumbu. Monks in red robes debate in the courtyard before dawn, and the valley's villages still date their year by its calendar.",
      },
      {
        title: "The stone-walled fields",
        body: "Potato terraces built from river stone climb the slopes below the glacier — the crop that turned a trading people into farmers, and still feeds the teahouses on the trail.",
      },
    ],
    festivals: [
      { name: "Mani Rimdu", when: "Oct – Nov, Tengboche", what: "Three days of masked cham dances, long horns and the blessing of the valley." },
      { name: "Lhosar", when: "Feb – Mar", what: "Sherpa New Year: homes are cleaned, relatives are visited, and the dungchen sounds from the rooftops." },
      { name: "Sagarmatha Day", when: "29 May", what: "The anniversary of the first ascent, marked in Namche with a puja for the mountain." },
    ],
    tastes: ["Shyak drapa — potato and noodle soup", "Thukpa — hearty noodle soup", "Chhang — warm millet beer", "Chhurpi — yak cheese dried on the roof"],
    highlights: [
      "Namche Bazaar, the Sherpa market town built into a hillside",
      "Tengboche Monastery, the oldest in the valley, under Ama Dablam",
      "Kala Patthar, the dawn viewpoint for Everest itself",
      "The Sherpa culture museum and the work of the Himalayan Trust",
    ],
    gettingThere: "Fly from Kathmandu to Lukla, then walk in over five to six days through the national park.",
    gallery: [
      { img: sagarmathaCulture.url, alt: "A Sherpa home in the Khumbu with butter lamps on a wooden shelf", caption: "Butter lamps and hand-woven wool in a stone house above the trail." },
      { img: sagarmathaDetail.url, alt: "Prayer flags strung across a suspension bridge over the Dudh Koshi", caption: "Flags replaced at every crossing — the wind reads them for the valley." },
    ],
  },
  {
    slug: "annapurna",
    name: "Annapurna",
    tag: "Sanctuary of peaks",
    region: "Gandaki, Annapurna Conservation Area",
    height: "8,091 m at the summit",
    season: "Oct – Nov · Mar – Apr",
    language: "Nepali, Thakali and Gurung",
    img: annapurna.url,
    alt: "Rhododendron forest in the Annapurna region with snow peaks behind",
    lede: "The Annapurna range runs fifty-five kilometres across the Gandaki valley, and the trail into its sanctuary climbs from subtropical forest to a crater of ice.",
    story: [
      "This is the most walkable of the great ranges. Stone steps rise through villages of terraced fields, past hot springs and Thakali kitchens, and in spring the hillsides burn crimson with rhododendron.",
      "At the head of the valley the walls close in — Machapuchare's fish-tail fin, Annapurna South, Hiunchuli — and the sanctuary opens as a bowl of glacier, silent except for the sound of shifting snow.",
    ],
    culture: [
      {
        title: "Thakali kitchens",
        body: "The Thakali trading communities built their wealth on the salt route to Tibet and their reputation on the kitchen: a Thakali set arrives in brass bowls, refilled until you stop.",
      },
      {
        title: "Gurung villages",
        body: "Ghandruk and Ghorepani are stone villages on the ridge, with slate roofs, wooden doors carved with deities, and a history of Gurkha service that reaches back two centuries.",
      },
      {
        title: "The terraces",
        body: "Rice, millet and buckwheat are worked by hand on slopes that would be impossible anywhere else — the terraces hold the hillside together as much as they feed it.",
      },
    ],
    festivals: [
      { name: "Tamu Lhosar", when: "Late Dec", what: "Gurung New Year — drums, the ghyabra dance, and families visiting in new clothes." },
      { name: "Ghiyu Ghyang", when: "Jan – Feb", what: "A Thakali ancestor rite held in the household shrine, with the village invited afterwards." },
      { name: "Indra Jatra", when: "Sep – Oct", what: "The masked dance of the goddess Kumari, carried through the old squares of the valley towns." },
    ],
    tastes: ["Thakali set — dal bhat in brass bowls", "Ghurk ko dum — steamed rice cakes", "Siuru — local millet spirit", "Trout from the Seti river"],
    highlights: [
      "Poon Hill at sunrise, a full panorama of the western Himalaya",
      "Machapuchare, the closed and sacred fish-tail peak",
      "Ghorepani and Ghandruk, stone villages on the ridge",
      "Tatopani's hot springs below the trail",
    ],
    gettingThere: "Drive from Kathmandu to Pokhara, then on to the trailheads at Naya Pul or Birethanti.",
    gallery: [
      { img: annapurnaCulture.url, alt: "A Thakali meal of rice, lentils and vegetables on brass plates", caption: "A Thakali set — refilled until you say you have had enough." },
      { img: annapurnaDetail.url, alt: "Terraced rice fields below the Annapurna range at sunrise", caption: "Terraces worked by hand, holding the hillside together." },
    ],
  },
  {
    slug: "lumbini",
    name: "Lumbini",
    tag: "Birthplace of the Buddha",
    region: "Rupandehi, Lumbini Province",
    height: "618 m above sea level",
    season: "Oct – Mar",
    language: "Nepali, Tharu and Awadhi",
    img: lumbini.url,
    alt: "The Lumbini sacred garden at golden hour with monks walking a brick path",
    lede: "Lumbini is the garden where Siddhartha Gautama was born, and it has been a place of pilgrimage for more than two thousand years.",
    story: [
      "The Sacred Garden is quiet: sal trees, a holy pond, the foundations of an Ashokan pillar raised in the third century BCE, and the Mayadevi temple built over the birth marker.",
      "Around the garden, Buddhist nations have built their own monasteries and temples — Thai, Chinese, Korean, Tibetan, Burmese — so a single walk crosses a hundred architectural traditions, each kept by the people who came to build it.",
    ],
    culture: [
      {
        title: "The Sacred Garden",
        body: "A grid of brick pathways under sal trees, kept as an open-air monastery. Pilgrims walk it clockwise, and at dusk the lamps along the water are lit one by one.",
      },
      {
        title: "Monasteries by nation",
        body: "The Lumbini Development Trust allotted land to Buddhist countries in the 1970s. The result is a working map of the tradition — a Thai ubosot, a Chinese pagoda, a Tibetan gompa, all within a short walk.",
      },
      {
        title: "Tharu villages nearby",
        body: "Outside the park, the Tharu people of the Terai keep their own houses of clay and thatch, their own harvest festival, and a cuisine built on mustard greens and dried fish.",
      },
    ],
    festivals: [
      { name: "Buddha Jayanti", when: "May, full moon", what: "The birth, enlightenment and death of the Buddha — the garden fills with pilgrims and lamps." },
      { name: "Uku Purnima", when: "Nov – Dec", what: "The Tharu harvest festival of thanks, with dance and feasting in the villages around the park." },
      { name: "Lumbini Day", when: "24 Nov", what: "The UNESCO listing is marked with processions and a lighting of the garden." },
    ],
    tastes: ["Thakali set", "Chiura — beaten rice", "Tharu ko thakari — mustard greens with dried fish", "Sweets from the Newar shops in the bazaar"],
    highlights: [
      "Mayadevi Temple and the marker of the birthplace",
      "The Ashokan pillar, one of the oldest dated monuments in Nepal",
      "Puskarini, the sacred pond beside the garden",
      "Monasteries built by countries from Thailand to Mongolia",
    ],
    gettingThere: "Fly to Gautam Buddha Airport at Bhairahawa, or drive from Kathmandu via Butwal.",
    gallery: [
      { img: lumbiniCulture.url, alt: "Monks in maroon robes seated in a meditation hall in Lumbini", caption: "An evening meditation hall, lit only by candles." },
      { img: lumbiniDetail.url, alt: "The Ashokan pillar in the Lumbini sacred garden", caption: "The pillar raised by Ashoka in the third century BCE." },
    ],
  },
  {
    slug: "mustang",
    name: "Mustang",
    tag: "The lost kingdom",
    region: "Upper Mustang, Gandaki",
    height: "3,840 m at Lo Manthang",
    season: "Mar – Nov",
    language: "Lhokpa and other Tibetic languages",
    img: mustang.url,
    alt: "Ochre cliffs and a whitewashed village in Upper Mustang",
    lede: "Upper Mustang was the Kingdom of Lo, a Tibetan-speaking land that stayed closed to outsiders until 1992.",
    story: [
      "Beyond the Annapurna massif the land turns arid and ochre. Wind-carved cliffs hold hundreds of cave dwellings, some carved a thousand years ago, and the trails between them are no wider than a mule.",
      "Lo Manthang still sits behind a high mud wall, its whitewashed houses clustered around a royal palace and three monasteries. Time here is measured in harvests and festival days, not in seasons of visitors.",
    ],
    culture: [
      {
        title: "The Kingdom of Lo",
        body: "Founded in 1380, the kingdom kept its own king, its own law and its own border with Tibet. The royal palace still stands at the centre of the walled city, and the king's family still lives there.",
      },
      {
        title: "The cave kingdom",
        body: "Hundreds of rooms were hollowed out of the cliffs at Gar Gyek and Chhung Kar — homes, granaries and meditation cells, some reached only by ladder.",
      },
      {
        title: "Lhokpa dress and craft",
        body: "Women wear the chuba, a long woolen robe, with turquoise and coral; men wear a folded cap and a woolen coat. Wool is spun and woven in the house, not bought.",
      },
    ],
    festivals: [
      { name: "Tiji", when: "May – Jun, Lo Manthang", what: "Three days of masked dance re-enacting the victory of the demon-slayer Dorje Jono over the demon that threatened the valley." },
      { name: "GhaTau", when: "Aug – Sep", what: "The harvest rite, when the barley is cut and the village's oath is renewed at the shrine." },
      { name: "Dyava Pancha", when: "Jan – Feb", what: "A masked dance performed in the courtyard of the royal palace." },
    ],
    tastes: ["Thukpa — noodle soup with meat", "Shaphale — meat-filled pastry", "Salted butter tea", "Nasar — roasted highland barley"],
    highlights: [
      "Lo Manthang, the walled capital of the old kingdom",
      "The cave complexes of Gar Gyek and Chhung Kar",
      "Tashi Lhunpo, the largest monastery in the valley",
      "Ghomiya's hot springs below the cliffs",
    ],
    gettingThere: "Fly from Pokhara to Jomsom, then ride or walk north along the Kali Gandaki to Lo Manthang.",
    gallery: [
      { img: mustangCulture.url, alt: "A Mustang woman in a traditional woolen chuba in a stone doorway", caption: "The chuba, with turquoise and coral worn at the throat." },
      { img: mustangDetail.url, alt: "Cliff cave dwellings carved into ochre rock in Upper Mustang", caption: "Rooms hollowed out of the cliff at Gar Gyek." },
    ],
  },
  {
    slug: "rara",
    name: "Rara",
    tag: "Nepal's deepest lake",
    region: "Mugu, Rara National Park",
    height: "2,972 m above sea level",
    season: "Apr – Jun · Sep – Nov",
    language: "Nepali, with Thakali and hill dialects",
    img: rara.url,
    alt: "Rara Lake ringed by pine forest with snow peaks mirrored on the water",
    lede: "Rara is the largest lake in Nepal and the deepest, a sheet of blue water 167 metres down, held inside the country's smallest national park.",
    story: [
      "The lake sits in a fold of the Mahabharat Range, ringed by blue pine and fir. In the still hours before the wind rises, the peaks on the far shore appear whole in the water.",
      "The park is thinly settled and hard to reach, which is why it stays quiet. Red panda and musk deer move through the forest above the waterline, and the villages around the lake keep their own festivals and dialects.",
    ],
    culture: [
      {
        title: "Villages at the water's edge",
        body: "Rara, Chhapya and Dholka are small settlements of stone houses and slate roofs, where the year is organised around barley, potatoes and the arrival of the mule trains.",
      },
      {
        title: "The forest above the lake",
        body: "Blue pine, fir and rhododendron climb the slopes. The park protects one of the last steady populations of red panda in western Nepal.",
      },
      {
        title: "Thakali influence",
        body: "Trade along the Kali Gandaki brought Thakali families into Mugu; their kitchens and their brass bowls are still the measure of a good meal here.",
      },
    ],
    festivals: [
      { name: "Daura Shobha", when: "Jan – Feb", what: "A Thakali dance of the harvest season, performed in the village square." },
      { name: "Maghe Sankranti", when: "Mid-Jan", what: "The turn of the sun — sesame, molasses and ghee, and a bath in cold water." },
      { name: "Dashain", when: "Oct – Nov", what: "The longest holiday of the year, when families return to the village and the kites come out." },
    ],
    tastes: ["Thakali set", "Khasi ko masu — goat curry", "Sidra — fermented bamboo shoot", "Alamchhi — buckwheat pancake"],
    highlights: [
      "The lake's clear blue water at first light",
      "Rara Hill, the viewpoint above the northern shore",
      "Forest home to red panda, musk deer and hundreds of birds",
      "Thakali and Tharu villages on the edge of the park",
    ],
    gettingThere: "Fly from Nepalgunj to Talcha, then walk down to the lake in about two hours.",
    gallery: [
      { img: raraCulture.url, alt: "Women preparing grain and dried fish in a stone kitchen in western Nepal", caption: "A stone kitchen above the lake — grain, dried fish, wood smoke." },
      { img: raraDetail.url, alt: "A blue pine forest path above Rara Lake in morning mist", caption: "The pine path down to the water before the wind rises." },
    ],
  },
  {
    slug: "langtang",
    name: "Langtang",
    tag: "Valley of the glacier",
    region: "Rasuwa, Langtang National Park",
    height: "4,984 m at Kyanjin Ri",
    season: "Mar – May · Oct – Nov",
    language: "Tamang and Nepali",
    img: langtang.url,
    alt: "Yaks grazing in Langtang Valley with prayer flags and snow peaks behind",
    lede: "Langtang Valley lies north of Kathmandu, a green trough of meadow and glacier held under the wall of Langtang Lirung.",
    story: [
      "The walk in is short and steep, climbing through oak and bamboo past Tamang villages where the houses are timber and stone and the yards are full of drying corn.",
      "At the head of the valley, Kyanjin Gompa sits below a glacier that calves into a stream. From the ridge above, the whole valley unfolds — a place that rebuilt itself, house by house, after the 2015 earthquake.",
    ],
    culture: [
      {
        title: "Tamang villages",
        body: "The Tamang people are the oldest inhabitants of the Kathmandu basin's northern edge. Their houses are timber and stone, their lamas keep the funerary rites, and their New Year is the valley's biggest day.",
      },
      {
        title: "Kyanjin Gompa",
        body: "A small monastery at the head of the valley, with a cheese factory beside it that has made yak cheese from the summer pasture's milk since 1996.",
      },
      {
        title: "The rebuilt homes",
        body: "After 2015 the valley's villages were reconstructed with local stone and timber framing, and the trail's teahouses opened again one at a time.",
      },
    ],
    festivals: [
      { name: "Tamu Lhosar", when: "Late Dec", what: "Tamang and Gurung New Year — the dyan and the madal, and the whole village dancing in the square." },
      { name: "Gai Jatra", when: "Aug – Sep", what: "The festival of cows, when families remember those who died in the past year." },
      { name: "Buddha Jayanti", when: "May, full moon", what: "Lamps and circumambulation at the valley's gompas." },
    ],
    tastes: ["Yak cheese and chhurpi from Kyanjin", "Sel roti — fried rice flour rings", "Gundruk — fermented greens", "Raksi — millet spirit"],
    highlights: [
      "Kyanjin Gompa, the monastery at the head of the valley",
      "Kyanjin Ri, the ridge viewpoint over the glacier",
      "Tamang villages and their cheese factories",
      "Gosainkunda, the high lake reached from the same park",
    ],
    gettingThere: "Drive from Kathmandu to Syabrubesi, then walk up the valley from there.",
    gallery: [
      { img: langtangCulture.url, alt: "A Tamang family churning yak butter beside a stone house in Langtang", caption: "Butter churned by hand for the monastery's tea." },
      { img: langtangDetail.url, alt: "A glacier tongue above Kyanjin Gompa with moraine stones", caption: "The glacier above Kyanjin, melting into the valley stream." },
    ],
  },
  {
    slug: "manaslu",
    name: "Manaslu",
    tag: "Mountain of the spirit",
    region: "Gorkha, Manaslu Conservation Area",
    height: "8,163 m at the summit",
    season: "Sep – Nov · Apr – May",
    language: "Nubri and Tsum, with Nepali",
    img: manaslu.url,
    alt: "A carved mani wall and rhododendron forest below the Manaslu massif",
    lede: "Manaslu, the mountain of the spirit, is the eighth highest peak on Earth, and the trail that circles it passes villages that have kept their own language and gods.",
    story: [
      "The circuit follows the Budhi Gandaki gorge upstream, through subtropical forest into a land of stone houses and long mani walls carved with prayers. The villages are Tibetan-descended, and the rhythm of the day is set by herding and prayer.",
      "Above Samdo the valley narrows toward Larkya La, a high pass of ice and scree. Crossing it is the hinge of the walk: on the far side, the land opens toward the Annapurna ranges.",
    ],
    culture: [
      {
        title: "Nubri and Tsum",
        body: "Two valleys of Tibetan-descended people, each with its own dialect. Tsum was a separate kingdom until the eighteenth century, and its villages still keep their own lamas and festivals.",
      },
      {
        title: "The mani walls",
        body: "Kilometres of stone carved with the six-syllable mantra line the trail. At Punggen Gompa the wall is so long it takes a minute to walk past — every stone placed by hand.",
      },
      {
        title: "Bhotia trade",
        body: "These were salt-trade villages. The old routes over the pass to Tibet still carry mule trains in the short summer, and the houses are built to hold grain for a winter of snow.",
      },
    ],
    festivals: [
      { name: "Lhosar", when: "Feb – Mar, Tsum Valley", what: "The Tibetan New Year, with the village's own cham dances at the gompa." },
      { name: "Buddha Jayanti", when: "May, full moon", what: "The valley's gompas open their doors and the mani walls are circumambulated." },
      { name: "Mani Rimdu", when: "Nov – Dec", what: "Masked dance and long horns in the northern villages of the circuit." },
    ],
    tastes: ["Tsum pa cheese and chhurpi", "Thukpa — noodle soup", "Butter tea with tsampa", "Rice and bamboo shoots in the lower valleys"],
    highlights: [
      "Samdo, one of the highest year-round villages in Nepal",
      "Larkya La, the ice pass at the top of the circuit",
      "Punggen Gompa and the mani walls along the gorge",
      "Tibetan-descended villages with their own festivals",
    ],
    gettingThere: "Drive from Kathmandu to the trailhead at Soti Khola, then walk upstream along the Budhi Gandaki.",
    gallery: [
      { img: manasluCulture.url, alt: "A man in a woolen coat turning a prayer wheel in a stone village", caption: "The prayer wheel at the village gate, turned on the way out." },
      { img: manasluDetail.url, alt: "The Budhi Gandaki gorge with a suspension bridge over a turquoise river", caption: "The Budhi Gandaki, the river the circuit follows upstream." },
    ],
  },
  {
    slug: "bandipur",
    name: "Bandipur",
    tag: "A hill town in time",
    region: "Tanahun, Gandaki",
    height: "1,030 m above sea level",
    season: "Oct – Apr",
    language: "Nepali and Newari",
    img: bandipur.url,
    alt: "The stone streets and slate roofs of Bandipur's Newari old town at dusk",
    lede: "Bandipur is a Newari hill town that was left off the highway's main line, and its cobbled streets, brick houses and slate roofs have stayed largely as they were.",
    story: [
      "The town is walked, not driven: a single cobbled street runs the length of the ridge, opening into small squares where temples, wells and rest-houses still hold their old uses.",
      "From Tundikhel, the flat grassy ground above the town, the view runs the length of the valley to the Manaslu range. In the evening the lamps come on one street at a time.",
    ],
    culture: [
      {
        title: "Newari houses",
        body: "Brick walls, carved timber windows and slate roofs. The best-preserved homes keep their original lattice windows — each one cut by hand, no two alike.",
      },
      {
        title: "The temple squares",
        body: "Small open squares hold a shrine, a well and a rest-house. The town's religious life runs on the Newari calendar, not the national one.",
      },
      {
        title: "Craft and conservations",
        body: "Bandipur became a conservation town in the 1990s: through traffic was moved off the ridge, and the old houses were repaired rather than replaced.",
      },
    ],
    festivals: [
      { name: "Sithi Nakha", when: "Aug – Sep", what: "The town's wells and springs are cleaned and the whole street turns out for it." },
      { name: "Tihar", when: "Oct – Nov", what: "Five days of lamps, marigolds and the worship of crows, dogs and cows." },
      { name: "Bhay Khabun", when: "Apr – May", what: "A masked bhairav dance performed in the old square." },
    ],
    tastes: ["Newari achi — beaten rice with lentils and choila", "Aloo tama — potato with fermented bamboo", "Sel roti", "Millet liquor from the hills"],
    highlights: [
      "Tundikhel, the ridge-top meadow above the town",
      "The cobbled main street and its Newari houses",
      "Siddi Binda, the spring shrine below the old town",
      "Sunset over the Manaslu range",
    ],
    gettingThere: "Drive from Kathmandu or Pokhara along the Prithvi Highway, then walk up from the highway.",
    gallery: [
      { img: bandipurCulture.url, alt: "An artisan carving a wooden window frame in Bandipur", caption: "A lattice window cut by hand — no two are alike." },
      { img: bandipurDetail.url, alt: "A cobbled street in Bandipur with brick houses and slate roofs", caption: "The main street, walked rather than driven." },
    ],
  },
  {
    slug: "janakpur",
    name: "Janakpur",
    tag: "City of Sita",
    region: "Dhanusha, Madhesh",
    height: "76 m above sea level",
    season: "Oct – Mar",
    language: "Maithili and Nepali",
    img: janakpur.url,
    alt: "The gilded domes and carved pillars of Janaki Mandir in Janakpur",
    lede: "Janakpur is the city of Sita, the bride of Rama in the Ramayana, and it is one of the most quietly beautiful places in the Terai.",
    story: [
      "Janaki Mandir rises in white marble and gold, its halls inlaid with stained glass and its courtyards filled with pilgrims. The temple marks the spot where, by tradition, Sita was found as a child in a furrow.",
      "The city keeps the Ramayana as living practice — songs, marriages, and the Vivah Panchami ceremony each autumn — and its artists still paint Mithila pictures of fish, parrots and lotuses on paper and wall.",
    ],
    culture: [
      {
        title: "Mithila painting",
        body: "Once painted on mud walls with rice paste and natural pigments, now made on paper. The motifs — fish, parrots, lotus, the sun — are passed from mother to daughter.",
      },
      {
        title: "The Maithili world",
        body: "Maithili is the language of the home, the market and the song. The city's poets wrote in it centuries before it was widely printed, and the courts still hear it.",
      },
      {
        title: "Sita Kund",
        body: "A stepped pond at the centre of the old city, ringed by small temples. Pilgrims bathe here before the mandir, and the water is full of marigold stems by evening.",
      },
    ],
    festivals: [
      { name: "Vivah Panchami", when: "Nov – Dec", what: "The wedding of Sita and Rama re-enacted with processions, marriage ceremonies and thousands of pilgrims." },
      { name: "Ram Navami", when: "Mar – Apr", what: "The birth of Rama, with the Ramayana read aloud through the day." },
      { name: "Chhath", when: "Nov", what: "Four days of sun worship at the pond — offerings carried into the water at dawn and dusk." },
    ],
    tastes: ["Dahi chiura — curd with beaten rice", "Mithila aloo achar", "Malpua and khaja", "Thekua — the Chhath biscuit"],
    highlights: [
      "Janaki Mandir and its stained-glass halls",
      "Sita Kund, the sacred pond at the centre of the city",
      "The Ramayana museum, the epic in art and object",
      "Mithila painting, made and sold in the old town",
    ],
    gettingThere: "Fly from Kathmandu to Janakpur, or cross from the Indian border at Jaynagar.",
    gallery: [
      { img: janakpurCulture.url, alt: "An artist painting a traditional Mithila pattern on handmade paper", caption: "A godna pattern — fish, parrots and lotus in natural pigment." },
      { img: janakpurDetail.url, alt: "Stained glass light falling on the marble floor of Janaki Mandir", caption: "Coloured light on the marble inside the mandir." },
    ],
  },
  {
    slug: "kanchenjunga",
    name: "Kanchenjunga",
    tag: "Five treasures of snow",
    region: "Taplejung, Kanchenjunga Conservation Area",
    height: "8,586 m at the summit",
    season: "Apr – May · Sep – Nov",
    language: "Bantawa and other Kirati languages",
    img: kanchenjunga.url,
    alt: "The great pyramid of Kanchenjunga at sunrise above a sea of clouds",
    lede: "Kanchenjunga, the third highest mountain on Earth, is the five treasures of snow — and the eastern valley that holds it is the least visited of Nepal's great trekking regions.",
    story: [
      "The walk in takes days, climbing the Arun and Ghunsa valleys through forest and rhododendron into a high country of glacier and wind. Villages are small and far apart, and the mountains keep their distance for a long time before they arrive.",
      "The mountain itself is a long wall of ice with five summits, and it is sacred to the people who live beneath it. Trekkers walk around its feet, never toward its top, and the silence of the upper valley is the point of the journey.",
    ],
    culture: [
      {
        title: "Kirati villages",
        body: "The Rai and Limbu peoples of the eastern hills keep the Kirati faith — ancestor worship, a priestly line, and a calendar of harvest rites that runs alongside the Hindu one.",
      },
      {
        title: "Ghunsa",
        body: "A village of timber houses at 3,400 m, the last steady settlement before the glacier. Its families move between the lower fields and the summer pasture through the year.",
      },
      {
        title: "The sacred mountain",
        body: "Kanchenjunga is a deity, not a summit. The five summits are the five treasures — gold, silver, lapis, grain and medicine — and the mountain's face is not climbed from the Nepali side.",
      },
    ],
    festivals: [
      { name: "Sakela / Sirijonga", when: "Apr – May", what: "The Kirati New Year, with the Sakela dance performed in a line through the village." },
      { name: "Dhumro", when: "Jan", what: "A Kirati dance of the winter season, held in the village square." },
      { name: "Lhosar", when: "Feb – Mar", what: "Tibetan New Year in the upper valleys, with the gompa's cham dances." },
    ],
    tastes: ["Rai ko raksi — millet spirit", "Khorca — steamed rice cakes", "Aloo ko achar", "Dried bamboo shoots and gundruk"],
    highlights: [
      "The north and south base camps beneath the five summits",
      "Ghunsa, a village of timber houses at 3,400 m",
      "The Mirgin La pass and its view across the range",
      "Yalung Glacier, seen from the western side of the circuit",
    ],
    gettingThere: "Fly to Bhadrapur or Taplejung, then walk in for several days up the Ghunsa valley.",
    gallery: [
      { img: kanchenjungaCulture.url, alt: "A Kirati family in a timber house in Ghunsa village with barley drying on the roof", caption: "Barley drying on a timber roof at Ghunsa." },
      { img: kanchenjungaDetail.url, alt: "The Yalung Glacier below Kanchenjunga in cold morning light", caption: "The Yalung Glacier, seen from the western side of the circuit." },
    ],
  },
  {
    slug: "kathmandu",
    name: "Kathmandu",
    tag: "Valley of temples",
    region: "Kathmandu Valley, Bagmati",
    height: "1,400 m on the valley floor",
    season: "Oct – Apr",
    language: "Nepal Bhasa (Newari) and Nepali",
    img: boudha.url,
    alt: "Pilgrims circling the white dome of Boudhanath stupa at dusk",
    lede: "Three royal cities share one bowl-shaped valley, and seven of its monument zones together form a single UNESCO World Heritage Site.",
    story: [
      "Kathmandu, Patan and Bhaktapur were once rival Malla kingdoms, each with its own Durbar Square of palaces, pagodas and stepped temples. The Newar craftsmen who built them are still here, carving windows and casting bronze in the lanes behind.",
      "At Boudhanath the great stupa's eyes look out over Tibetan monasteries; at Pashupatinath, on the Bagmati, cremations burn on the ghats beside one of Hinduism's holiest shrines of Shiva. Swayambhunath watches over it all from its hill of monkeys.",
    ],
    culture: [
      { title: "Newar guthis", body: "Community trusts called guthis have for centuries maintained temples, run festivals and organised the rituals of each neighbourhood." },
      { title: "The Kumari", body: "A young girl from the Shakya clan is worshipped as the living goddess Kumari, and lives in the Kumari Ghar on Kathmandu Durbar Square." },
      { title: "Bahals and courtyards", body: "Old Buddhist monastery courtyards, bahals, sit hidden behind street fronts, each with its own shrine, water spout and resting platform." },
    ],
    festivals: [
      { name: "Indra Jatra", when: "Aug – Sep", what: "The Kumari is pulled through the old city in a chariot and masked Lakhe dancers roam the streets." },
      { name: "Dashain", when: "Sep – Oct", what: "Nepal's longest festival: tika and jamara blessings from elders, kites and bamboo swings." },
      { name: "Bisket Jatra", when: "April, Bhaktapur", what: "Nepali New Year in Bhaktapur, with a tug-of-war over a towering temple chariot." },
    ],
    tastes: ["Newari samay baji — beaten rice feast", "Yomari — sweet rice dumplings", "Bara — lentil patties", "Juju dhau — Bhaktapur's 'king of curds'"],
    highlights: [
      "Kathmandu, Patan and Bhaktapur Durbar Squares",
      "Boudhanath and Swayambhunath stupas",
      "Pashupatinath on the banks of the Bagmati",
      "Changu Narayan, the valley's oldest temple",
    ],
    gettingThere: "Tribhuvan International Airport sits in the valley; most international visitors arrive here.",
    gallery: [
      { img: bhaktapur.url, alt: "Five-tiered Nyatapola pagoda in Bhaktapur's Taumadhi Square", caption: "Bhaktapur, the best preserved of the valley's three royal cities." },
      { img: kathmanduDetail.url, alt: "Pagoda temples of Kathmandu Durbar Square at dusk", caption: "Durbar Square at dusk, when the lamps are lit." },
    ],
  },
  {
    slug: "pokhara",
    name: "Pokhara",
    tag: "Lakes and peaks",
    region: "Kaski, Gandaki",
    height: "about 820 m, beneath 8,000 m peaks",
    season: "Oct – Nov · Mar – Apr",
    language: "Nepali, Gurung and Magar",
    img: pokharaHero.url,
    alt: "Phewa Lake mirroring Machapuchare at dawn",
    lede: "Few places on Earth rise so steeply: from Pokhara's lakes the Annapurna range climbs to over 8,000 metres within about thirty kilometres.",
    story: [
      "Phewa Lake is the city's heart. Boats are rowed to Tal Barahi, a small pagoda to the goddess Durga on an island, and at dawn the fishtail summit of Machapuchare hangs upside down in the water.",
      "Pokhara is the start and end of many treks into the Annapurna region, and its hills — Sarangkot, the World Peace Pagoda ridge, Australian Camp — are where travellers come for sunrise over the range and paragliding thermals.",
    ],
    culture: [
      { title: "Gurung heritage", body: "The hills around Pokhara are Gurung country, known for the Gurkha soldiers they have sent abroad and the Gurung Museum's record of their traditions." },
      { title: "Tibetan settlements", body: "Tashi Palkhel and Tashiling, settled by Tibetan refugees from 1959, keep monasteries and carpet-weaving workshops." },
      { title: "Lakeside life", body: "Fishing families of the Jalari community still cast nets on Phewa and the quieter Begnas and Rupa lakes." },
    ],
    festivals: [
      { name: "Tihar", when: "Oct – Nov", what: "Festival of lights: crows, dogs and cows are honoured, and the lakeside glows with oil lamps." },
      { name: "Pokhara Street Festival", when: "Late December", what: "Lakeside fills with food stalls and music to welcome the new year." },
      { name: "Tamu Lhosar", when: "30 December", what: "Gurung New Year, celebrated in traditional dress with dances." },
    ],
    tastes: ["Fresh lake fish, fried with chilli", "Thakali dal bhat", "Gurung-style pork sekuwa", "Tibetan tingmo bread"],
    highlights: [
      "Sunrise over the Annapurnas from Sarangkot",
      "Rowing to Tal Barahi temple on Phewa Lake",
      "The World Peace Pagoda above the lake",
      "The International Mountain Museum",
    ],
    gettingThere: "About 25 minutes by air from Kathmandu, or 6–8 hours by tourist bus on the Prithvi Highway.",
    gallery: [
      { img: pokharaCulture.url, alt: "Paragliders above Phewa Lake with Machapuchare behind", caption: "Paragliders ride the morning thermals off Sarangkot." },
      { img: annapurna.url, alt: "Trekkers among rhododendrons in the Annapurna foothills", caption: "The Annapurna trails begin a short drive from the lake." },
    ],
  },
  {
    slug: "chitwan",
    name: "Chitwan",
    tag: "Wild Terai",
    region: "Chitwan National Park, Bagmati",
    height: "about 150 m on the plains",
    season: "Oct – Mar",
    language: "Tharu and Nepali",
    img: chitwanHero.url,
    alt: "Morning mist over the grasslands of Chitwan",
    lede: "Nepal's first national park, founded in 1973 and a UNESCO World Heritage Site, is home to the greater one-horned rhinoceros and the Bengal tiger.",
    story: [
      "In the lowland Terai, sal forest and tall elephant grass line the Rapti and Narayani rivers. Dawn canoe trips drift past mugger crocodiles and kingfishers, and walks with licensed naturalist guides look for rhino tracks in the mud.",
      "Conservation here is a modern success story: the rhino population, close to collapse in the 1960s, has recovered to several hundred animals according to the park's national counts.",
    ],
    culture: [
      { title: "The Tharu", body: "The indigenous Tharu people have lived in the Terai for centuries, and are among the few long known to resist malaria in these forests." },
      { title: "Painted houses", body: "Traditional Tharu homes are built of mud and grass, their walls painted with geometric patterns and animals." },
      { title: "Stick dance", body: "The Tharu stick dance, once performed to scare away wild animals, is now performed in community houses in Sauraha." },
    ],
    festivals: [
      { name: "Maghi", when: "Mid-January", what: "Tharu New Year: feasts, dances and visits to elders." },
      { name: "Chitwan Elephant Festival", when: "December", what: "A festival around elephants and conservation at Sauraha (held in some years; check dates)." },
      { name: "Chhath", when: "Oct – Nov", what: "Offerings to the setting and rising sun along the Narayani." },
    ],
    tastes: ["Ghonghi — river snails", "Dhikri — steamed rice-flour rolls", "Fish curry from the Narayani", "Bagiya — Tharu rice dumplings"],
    highlights: [
      "Jungle walks and jeep drives with licensed guides",
      "Dawn canoe trips on the Rapti river",
      "The gharial breeding centre at Kasara",
      "Tharu cultural shows and village walks in Sauraha",
    ],
    gettingThere: "Fly to Bharatpur (20 minutes from Kathmandu) or drive about 5–6 hours to Sauraha.",
    gallery: [
      { img: chitwanCulture.url, alt: "Tharu villagers performing the stick dance in a village courtyard", caption: "The Tharu stick dance at golden hour." },
      { img: chitwanDetail.url, alt: "A dugout canoe on the misty Rapti river at dawn", caption: "Dugout canoes drift down the Rapti at first light." },
    ],
  },
];

export function getDestination(slug: string | undefined): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
