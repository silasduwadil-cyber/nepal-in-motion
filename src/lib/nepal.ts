export const seasons = [
  { slug: "spring", name: "Spring", months: "Mar – May", text: "Rhododendron forests turn crimson, and the second trekking season peaks. Haze can soften the views by late May.", go: ["sagarmatha", "langtang", "annapurna"], festivals: ["Holi", "Bisket Jatra", "Buddha Jayanti"] },
  { slug: "summer", name: "Summer & monsoon", months: "Jun – Aug", text: "The monsoon greens the hills and paddy fields. Mustang lies in the rain shadow and stays dry; elsewhere expect leeches and landslides.", go: ["mustang", "kathmandu", "lumbini"], festivals: ["Ropain (rice planting)", "Janai Purnima", "Gai Jatra"] },
  { slug: "autumn", name: "Autumn", months: "Sep – Nov", text: "Rain-washed skies make this the classic trekking season — the clearest views and the busiest trails.", go: ["sagarmatha", "manaslu", "annapurna", "pokhara"], festivals: ["Indra Jatra", "Dashain", "Tihar", "Chhath"] },
  { slug: "winter", name: "Winter", months: "Dec – Feb", text: "Cold, clear and quiet. Valleys and the Terai are mild — the best time for Chitwan and Lumbini; high passes may close with snow.", go: ["chitwan", "lumbini", "bandipur", "pokhara"], festivals: ["Maghe Sankranti", "Lhosar", "Shivaratri"] },
] as const;

export const foods = [
  { name: "Dal Bhat", text: "Lentil soup, rice, vegetable curry and pickle — eaten twice a day, and refilled until you stop. 'Dal bhat power, 24 hour.'" },
  { name: "Momo", text: "Steamed dumplings of Tibetan origin, filled with buffalo, chicken or vegetables, served with a tomato-sesame achar." },
  { name: "Sel Roti", text: "A ring-shaped, slightly sweet rice-flour bread fried for Tihar and Dashain." },
  { name: "Newari Samay Baji", text: "Beaten rice with spiced buffalo, black soybeans, egg and ginger — a ritual platter of the Kathmandu Valley." },
  { name: "Thakali Khana", text: "The Kali Gandaki's refined dal bhat, with buckwheat, gundruk and ghee." },
  { name: "Yomari", text: "Fish-shaped rice dumplings filled with molasses and sesame, made for the Yomari Punhi festival." },
  { name: "Gundruk", text: "Fermented leafy greens, dried in the sun — a sour, earthy national staple." },
  { name: "Juju Dhau", text: "Bhaktapur's 'king of curds', set in clay pots." },
];

export const experiences = [
  { slug: "trekking", name: "Trekking", text: "Teahouse trails from four days to four weeks.", link: "/treks" },
  { slug: "rafting", name: "Rafting", text: "The Trishuli for a first run; the Bhote Koshi and Sun Koshi for big white water." },
  { slug: "paragliding", name: "Paragliding", text: "Tandem flights from Sarangkot above Phewa Lake, Pokhara." },
  { slug: "biking", name: "Mountain biking", text: "Valley-rim trails around Kathmandu and the jeep roads of Mustang." },
  { slug: "wildlife", name: "Wildlife", text: "Rhino, tiger and over 500 bird species in Chitwan and Bardiya." },
  { slug: "flights", name: "Mountain flights", text: "Morning sightseeing flights from Kathmandu along the Everest range." },
];

export const heritage = [
  { name: "Four World Heritage Sites", text: "Kathmandu Valley, Lumbini, Sagarmatha National Park and Chitwan National Park are inscribed by UNESCO." },
  { name: "Pagoda architecture", text: "The Newar tiered pagoda, with carved wooden struts, was carried from the valley across Asia — tradition credits the craftsman Araniko." },
  { name: "Stupas and gompas", text: "Buddhist stupas from Boudhanath to Lo Manthang are walked clockwise, with prayer wheels turned as you pass." },
  { name: "Living festivals", text: "Dashain, Tihar, Holi, Lhosar and Chhath are celebrated across faiths and communities." },
  { name: "Many peoples", text: "The 2021 census records 142 castes and ethnic groups and 124 mother tongues." },
];

export const tips = [
  { title: "Visas", text: "Most nationalities can get a tourist visa on arrival at Tribhuvan airport. Check current rules on the Department of Immigration website before you fly." },
  { title: "Altitude", text: "Above 3,000 m, climb no more than 300–500 m of sleeping altitude a day and take a rest day every 1,000 m. Descend if symptoms worsen." },
  { title: "Insurance", text: "Carry travel insurance that covers helicopter evacuation up to the altitude you will reach." },
  { title: "Permits & guides", text: "Since April 2023 independent trekking is restricted in national parks and conservation areas; trek with a licensed guide. Restricted areas need special permits." },
  { title: "Money", text: "Nepali rupees are needed in the hills. ATMs are common in cities and rare on trails — carry cash." },
  { title: "Water", text: "Use a filter or purification tablets rather than buying plastic bottles on the trail." },
  { title: "Respect", text: "Remove shoes in temples, walk clockwise around stupas, use your right hand to give and receive." },
  { title: "Emergencies", text: "Tourist Police: 1144. Police: 100. Ambulance: 102." },
];

export const stats = [
  { value: 8, suffix: "", label: "of the world's fourteen 8,000-metre peaks" },
  { value: 4, suffix: "", label: "UNESCO World Heritage Sites" },
  { value: 142, suffix: "", label: "castes and ethnic groups (2021 census)" },
  { value: 8849, suffix: " m", label: "Everest, the highest point on Earth" },
];
