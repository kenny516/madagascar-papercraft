// English version of the editorial content in data.js. Each entry replaces the French fields of the same id;
// everything else (ids, positions, statuses, pieces) comes from data.js. Numbers and facts match the French sheets
// and their sources, so a change to a French sheet should be carried over here too.

export const ISLAND_EN = {
  intro: 'Split from India about 88 million years ago, Madagascar, the fourth largest island in the world, has evolved ' +
    'its wildlife and plants on its own. Nearly 90% of its species live nowhere else. Open the book, choose a region, ' +
    'then tap the paper pieces to fill your notebook.',
};

export const REGIONS_EN = {
  est: { nom: 'Eastern rainforest', lieu: 'Andasibe-Mantadia',
    texte: 'Mist, lianas and giant ferns: on the eastern escarpment, the moist trade wind feeds a dense forest where ' +
      'indris sing. It is the realm of chameleons, orchids and nocturnal lemurs.' },
  hautes: { nom: 'Central Highlands', lieu: 'Antsirabe, Ambositra, Itremo',
    texte: 'The heart of the island, mostly above 1,000 m: laterite hills, terraced rice fields and villages of red ' +
      'brick houses. A wild silkworm lives in the tapia woods, and the mountain streams shelter rare frogs found ' +
      'nowhere else.' },
  tsingy: { nom: 'Tsingy de Bemaraha', lieu: 'West, World Heritage Site',
    texte: 'A cathedral of limestone carved by water: grey pinnacles as sharp as blades, deep gorges and hanging dry ' +
      'forests where white sifakas leap.' },
  baobabs: { nom: 'Avenue of the Baobabs', lieu: 'Menabe, near Morondava',
    texte: 'Along the red laterite track, Grandidier’s baobabs rise like columns. Zebu carts pass by at sunset, and ' +
      'the fosa hunts in the nearby dry forests.' },
  sud: { nom: 'Southern spiny forest', lieu: 'Berenty, Ifaty',
    texte: 'A very dry land, often with less than 500 mm of rain a year: spiny octopus trees, aloes and euphorbias. ' +
      'More than 90% of the plants here are endemic. Ring-tailed lemurs sunbathe and the radiated tortoise grazes ' +
      'between the bushes.' },
  lagon: { nom: 'Coast and lagoon', lieu: 'Sainte-Marie, Nosy Be',
    texte: 'Nearly 5,000 km of coastline: mangroves, white sand beaches and coral reefs. From July to September, ' +
      'humpback whales come to give birth in the Sainte-Marie channel, and outrigger canoes glide across the lagoon.' },
};

export const STATUTS_EN = {
  LC: 'Least concern', NT: 'Near threatened', VU: 'Vulnerable', EN: 'Endangered', CR: 'Critically endangered',
  CITES: 'Protected (CITES Appendix II)', UNESCO: 'UNESCO World Heritage (1990)', DOM: 'Domestic animal',
  NE: 'Not evaluated by the IUCN', CULT: 'Cultivated plant',
};

export const SPECIES_EN = {
  // ---- East ----
  indri: { nom: 'Indri', taille: '60–90 cm, 6 to 9.5 kg', regime: 'Leaves, seeds, flowers',
    texte: 'The largest living lemur. Black and white, almost tailless, it lives in small family groups in the canopy ' +
      'and moves by great vertical leaps from one trunk to the next.',
    fait: 'Every morning, indri families sing together: their haunting wail can be heard more than 2 km away. No indri ' +
      'has ever survived for long in captivity.' },
  parson: { nom: 'Parson’s chameleon', taille: 'Up to 68 cm', regime: 'Insects, small vertebrates',
    texte: 'One of the largest chameleons in the world, green with orange eyes. Slow and discreet, it spends its life ' +
      'in the branches and can stay still for a long time, lying in wait.',
    fait: 'Madagascar alone is home to nearly half of the world’s chameleon species. Their eyes move independently and ' +
      'their tongue is longer than their body.' },
  ravinala: { nom: 'Traveller’s tree', taille: '6 to 12 m', regime: '—',
    texte: 'Its huge fan of paddle-shaped leaves has become the emblem of the island. It is not a palm but a close ' +
      'relative of the banana plant.',
    fait: 'The base of its leaves holds rainwater, hence the name “traveller’s tree”. Its seeds are wrapped in bright ' +
      'blue pulp, and its flowers are pollinated by lemurs.' },
  orchidee: { nom: 'Comet orchid', taille: 'Spur about 30 cm long, up to 45 cm', regime: '—',
    texte: 'A large, waxy, creamy-white star that is fragrant at night. Its nectar lies at the bottom of a dizzyingly ' +
      'long spur, as long as a forearm.',
    fait: 'In 1862, Darwin predicted that a moth with a giant proboscis must pollinate it. It was found in 1903: the ' +
      'hawk moth Xanthopan praedicta, whose proboscis can reach 28 cm.' },
  fougere: { nom: 'Tree fern', taille: 'Over 10 m', regime: '—',
    texte: 'A slender trunk, often covered in scales or spines, crowned with a rosette of huge fronds. It grows in the ' +
      'damp valleys and along the rivers of the eastern forest.',
    fait: 'Tree ferns already existed in the age of the dinosaurs: a very ancient lineage at the heart of the Malagasy ' +
      'forest.' },
  ayeaye: { nom: 'Aye-aye', taille: '30–37 cm + tail of 44 to 53 cm', regime: 'Grubs, seeds, fruit',
    texte: 'A nocturnal lemur with big ears and amber eyes. It taps the bark with its long middle finger, listens for ' +
      'grub tunnels, then gnaws the wood to catch them.',
    fait: 'Its incisors grow throughout its life, so it was first classified as a rodent. In some regions, a fady ' +
      '(taboo) makes it an animal of ill omen.' },
  uroplatus: { nom: 'Leaf-tailed gecko', taille: 'Up to 9 cm including the tail', regime: 'Insects',
    indice: 'A dead leaf with eyes… Look for a dry branch in the foreground, at the foot of a clump of ferns.',
    texte: 'By day it sleeps motionless among dry leaves, close to the ground. Its flattened, notched and veined tail ' +
      'perfectly mimics a chewed dead leaf. At night, it hunts insects.',
    fait: 'It has no eyelids: to clean its big eyes, it licks them with its tongue. It is also called the “satanic leaf-' +
      'tailed gecko” because of the small horns above its eyes.' },
  // ---- Central Highlands ----
  rizieres: { nom: 'Terraced rice fields', latin: 'Oryza sativa (rice)', taille: '—', regime: '—',
    texte: 'Rice is the basis of Malagasy meals. In the Highlands, around Antananarivo, Antsirabe or Fianarantsoa, the ' +
      'hills are cut into terraces to hold the water of the paddies.',
    fait: 'On average, a Malagasy person eats about 150 kg of rice a year, and rice provides more than half of the ' +
      'day’s calories. In Malagasy, “to have a meal” is in fact “mihinam-bary”: to eat rice.' },
  tapia: { nom: 'Tapia', taille: '5 to 7 m, sometimes up to 12 m', regime: '—',
    texte: 'This small, stocky tree forms open woodlands on the slopes of the Highlands, between 500 and 1,800 m above ' +
      'sea level. Its thick bark lets it survive the bush fires that sweep across the hills.',
    fait: 'Its fruits, voan’tapia, are edible. Custom says they are gathered once they have fallen: picking them from ' +
      'the tree is fady, that is, forbidden.' },
  landibe: { nom: 'Landibe, the wild silkworm', taille: '—', regime: 'Leaves, mainly tapia (caterpillar)',
    indice: 'Two small grey cocoons hang from a twig, at the foot of the tapia, on the left of the scene.',
    texte: 'This moth is a wild silkworm: its caterpillar lives mostly in tapia woods and spins a silk cocoon, inside ' +
      'which it becomes a chrysalis (soherina). The cocoons are gathered from April to June, then in September and ' +
      'October.',
    fait: 'Its silk is woven into lamba and lambamena, the shrouds in which the dead are wrapped, renewed during the ' +
      'famadihana, the turning of the bones. It cannot be farmed like the domestic silkworm: its cocoons are ' +
      'harvested in the tapia woods.' },
  mantella: { nom: 'Cowan’s mantella', taille: '22 to 31 mm', regime: 'Small invertebrates',
    texte: 'Black with orange-red patches at the base of its legs, it lives along mountain streams, among wet and ' +
      'mossy rocks, from 1,380 to 2,120 m above sea level, near Antoetra, Betafo and Itremo.',
    fait: 'It is only seen in the rainy season, at dawn and dusk. It is one of the most threatened frogs on the island: ' +
      'perhaps fewer than 500 adults remain, victims of trade, fires and the degradation of their streams.' },
  brevicaule: { nom: 'Pachypodium brevicaule', taille: 'Trunk up to 25 cm high, 10 to 40 cm wide', regime: '—',
    texte: 'An astonishing plant: its smooth, flattened trunk, much wider than it is tall, looks like a pebble resting ' +
      'on the rock. It grows in rock crevices, from south of Antananarivo to the Itremo massif.',
    fait: 'Large bright yellow flowers open on this almost invisible trunk. Like nearly all Pachypodium, it is listed ' +
      'in CITES Appendix II: its international trade is controlled.' },
  tenrec: { nom: 'Highland streaked tenrec', taille: '12 to 16 cm, 70 to 160 g', regime: 'Mostly earthworms',
    texte: 'Black with white stripes, tailless, with a pointed snout, it forages at night along forest edges near ' +
      'fields and rice paddies, looking for earthworms. Its barbed quills come off easily.',
    fait: 'It “talks” by rubbing the quills on its back: this rasping sound, partly ultrasonic, carries more than ' +
      '10 m, and the mother uses it to guide her young. From May to October, when food is scarce, it more often ' +
      'falls into torpor to save energy.' },
  // ---- Tsingy ----
  tsingy: { nom: 'The Tsingy', latin: 'Limestone karst', taille: 'Pinnacles up to 100 m', regime: '—',
    texte: 'A forest of stone: over millions of years, water seeping into the limestone dissolved it along its cracks ' +
      'and hollowed out caves; their roofs collapsed, leaving blades and deep canyons. Rope bridges and ladders let ' +
      'you cross them.',
    fait: '“Tsingy” is said to mean “where one cannot walk barefoot”. Bemaraha park has been a UNESCO World Heritage ' +
      'Site since 1990.' },
  decken: { nom: 'Decken’s sifaka', taille: '42–48 cm + tail of 50–60 cm, 3 to 5 kg', regime: 'Leaves, fruit, flowers',
    texte: 'An almost pure white lemur with a black face. It lives in the dry forests between the pinnacles and leaps ' +
      'from one limestone blade to another, on rock that is often scorching hot.',
    fait: 'On the ground, sifakas move upright in small sideways hops, as if they were dancing. In the trees, they ' +
      'cover up to 10 m in a single leap.' },
  pachypodium: { nom: 'Pachypodium', taille: 'Up to 6 m', regime: '—',
    texte: 'Nicknamed the “Madagascar palm” though it is not one: its swollen trunk, bristling with spines in groups ' +
      'of three, bears a tuft of leaves and large fragrant white flowers.',
    fait: 'Its fleshy trunk stores water, which lets it survive the long dry months clinging to the rocks. Like all ' +
      'Pachypodium, it is listed in CITES Appendix II: its international trade is controlled.' },
  brookesia: { nom: 'Armoured leaf chameleon', taille: 'Up to 10–11 cm', regime: 'Small insects',
    indice: 'A spiny pebble that blinks. Look at the limestone blocks at the foot of the pinnacles, at the front of the ' +
      'scene.',
    texte: 'This small brown chameleon, often with a yellowish head, lives only in the Tsingy de Bemaraha. It walks ' +
      'slowly through the leaf litter at the foot of the rocks, and the rows of spines on its back and flanks give ' +
      'it armour.',
    fait: 'Its spines hide small plates of bone: for a bird or a snake that swallows its prey whole, this armour ' +
      'makes a very unpleasant mouthful.' },
  // ---- Baobabs ----
  baobab: { nom: 'Grandidier’s baobab', taille: 'Up to 30 m, trunk up to 3 m across', regime: '—',
    texte: 'The most majestic of the baobabs: a smooth, reddish trunk, straight as a column, topped by a flat crown. ' +
      'The largest known Grandidier’s baobabs, radiocarbon dated, are thought to be 1,300 to 1,500 years old.',
    fait: 'Of the 8 baobab species in the world, 6 grow only in Madagascar. “Renala” means “mother of the forest”; ' +
      'the trunk stores water for the dry season.' },
  zebu: { nom: 'Zebu', taille: 'About 1.1 to 1.3 m at the shoulder', regime: 'Grasses',
    texte: 'Recognisable by its hump and lyre-shaped horns, the zebu pulls carts, ploughs the rice fields and is part ' +
      'of all of rural life in Madagascar.',
    fait: 'It arrived on the island about a thousand years ago and is a symbol of wealth and prestige; zebus are ' +
      'offered at major family ceremonies.' },
  fosa: { nom: 'Fosa', taille: '70–80 cm + a tail just as long', regime: 'Lemurs, small animals',
    texte: 'The largest carnivore on the island, as supple as a miniature puma. It hunts by day and by night, on the ' +
      'ground and in the trees, and lemurs often make up more than half of its prey.',
    fait: 'Its very flexible ankles let it climb down a trunk head first, like a squirrel. It belongs to a family of ' +
      'carnivores found only in Madagascar.' },
  microcebe: { nom: 'Madame Berthe’s mouse lemur', taille: '9–10 cm + tail of 13 cm, about 30 g',
    regime: 'Insect secretions, insects, fruit, gum',
    texte: 'The smallest primate in the world lives only in the dry forests of Menabe, around Kirindy. By day it ' +
      'sleeps in a nest of leaves and lianas, sometimes in a tree hollow, and comes out at nightfall to run on all ' +
      'fours along the thin branches.',
    fait: 'It weighs barely 30 g. Its big eyes reflect light: that is often how guides spot it, by headlamp.' },
  langaha: { nom: 'Leaf-nosed snake', taille: 'About 1 m', regime: 'Mostly lizards',
    indice: 'A twig hanging oddly from a stem, on the right of the scene, not far from the fosa.',
    texte: 'Thin as a liana, it stays still for hours, hanging from a branch, waiting for a lizard to pass by. Its ' +
      'brown colour and rigid body make it look like a twig.',
    fait: 'Males and females look different: the male has a long, pointed snout, the female a snout widened into the ' +
      'shape of a leaf. Its venom is weak: its rare bite is not deadly but can cause severe pain and swelling for ' +
      'several days.' },
  // ---- South ----
  catta: { nom: 'Ring-tailed lemur', taille: '39–46 cm + tail of 56–63 cm', regime: 'Fruit, leaves, flowers',
    texte: 'This lemur with a ringed tail lives in troops led by females. More at home on the ground than its ' +
      'cousins, it roams the spiny bush with its tail raised like a banner.',
    fait: 'In the morning, ring-tailed lemurs sit with their arms spread out, facing the sun to warm up. During ' +
      '“stink fights”, males rub scent on their tails and wave them at their rivals.' },
  tortue: { nom: 'Radiated tortoise', taille: 'Shell up to 40 cm', regime: 'Grasses, fruit, cactus',
    texte: 'Each scute of its domed shell carries a yellow star drawn on a dark background. It grazes slowly between ' +
      'the bushes of the arid South.',
    fait: 'It can live for more than 100 years: the famous Tu’i Malila is said to have reached 188. Poaching has made ' +
      'it very rare, even though local fady forbid eating or touching it.' },
  didierea: { nom: 'Octopus tree', taille: 'Up to 10 m', regime: '—',
    texte: 'Its grey stems wave like tentacles covered in spines and rows of small leaves. It belongs to the ' +
      'Didiereoideae, a group of plants (in the Didiereaceae family) found only in Madagascar.',
    fait: 'In the dry season it sheds its leaves and keeps only its spines: a perfect adaptation to the spiny forest, ' +
      'one of the most unusual habitats on the planet. Like all Didiereaceae, it is listed in CITES Appendix II.' },
  aloe: { nom: 'Southern aloe', taille: 'Up to 6 m', regime: '—',
    texte: 'Rosettes of thick, toothed leaves, from which spring long, much-branched clusters of scarlet flowers, ' +
      'sometimes pale pink.',
    fait: 'Madagascar has about 130 species of aloe, all endemic to the island. Their sap is used in traditional ' +
      'medicine, and almost all aloes are listed in CITES Appendix II.' },
  lepilemur: { nom: 'White-footed sportive lemur', taille: '24–26 cm + tail of 21–26 cm, about 550 g',
    regime: 'Leaves, flowers',
    texte: 'By day, it sleeps curled up in a tree hollow or a tangle of lianas. At night, it leaps from trunk to trunk ' +
      'and grazes on the leaves of the Didiereaceae, even though they are protected by long spines.',
    fait: 'Leaves are low in energy: to live on them, it moves as little as possible and spends much of the night ' +
      'still, keeping watch over its small territory.' },
  // ---- Coast and lagoon ----
  baleine: { nom: 'Humpback whale', taille: '15 to 16 m (up to 18 m), 30 to 40 t', regime: 'Krill, small fish',
    texte: 'Every southern winter, humpback whales leave the Antarctic and travel up to the Sainte-Marie channel to ' +
      'mate and give birth in warm, calm water. They leap out of the water and slap the surface.',
    fait: 'Its pectoral fins are up to about 4.6 m long, nearly a third of its body. Males sing complex songs that can ' +
      'last more than 20 minutes and change from one season to the next.' },
  requin: { nom: 'Whale shark', taille: 'Up to 12 m and more', regime: 'Plankton, small fish',
    texte: 'The largest fish in the world is nevertheless harmless: it swims with its mouth wide open to filter ' +
      'plankton. From September to December, it is often seen in the waters of Nosy Be.',
    fait: 'The white spots on its flanks form a unique pattern, like a fingerprint: researchers photograph them to ' +
      'recognise each individual from one year to the next.' },
  fano: { nom: 'Green turtle', taille: 'Shell up to 1.2 m, up to 200 kg', regime: 'Seagrass, algae',
    texte: 'It grazes the seagrass beds of the lagoon like a sea cow. As an adult, it is the only vegetarian sea ' +
      'turtle; it is named after its greenish fat, not its shell.',
    fait: 'Females return to lay their eggs on the beach where they were born, sometimes after more than 25 years. The ' +
      'temperature of the sand decides the sex of the hatchlings: the warmer it is, the more females are born.' },
  honko: { nom: 'Red mangrove', taille: '5 to 20 m', regime: '—',
    texte: 'Mangrove trees form the mangrove, a forest standing in salt water, mostly along the west coast. Their ' +
      'arching stilt roots anchor them in the mud and shelter crabs, shellfish and young fish.',
    fait: 'Its seeds sprout on the tree: long, pencil-shaped shoots drop and plant themselves in the mud, or float to ' +
      'another shore. The mangrove also protects the coast from cyclone waves.' },
  recif: { nom: 'Coral reef', taille: 'Polyps a few millimetres across', regime: 'Plankton, sugars from algae',
    texte: 'A reef is built by thousands of tiny animals, the polyps, which make a limestone skeleton. Their colours ' +
      'come from micro-algae that live in their tissues and feed them using sunlight.',
    fait: 'When the sea gets too warm, corals expel their algae and turn white: this is bleaching. The Great Reef of ' +
      'Toliara, in the south-west, is the largest reef system in Madagascar and the western Indian Ocean.' },
  clown: { nom: 'Clownfish', taille: 'About 11 cm', regime: 'Plankton, algae',
    indice: 'A flash of orange hides between the tentacles of an anemone, near the reef.',
    texte: 'It never strays from its anemone: the stinging tentacles protect it from predators, and in return it ' +
      'cleans and defends the anemone. A thin layer of mucus keeps it from being stung.',
    fait: 'All clownfish are born male. In each anemone, the largest becomes a female; if she disappears, the biggest ' +
      'male changes sex to replace her.' },
  crabe: { nom: 'Ghost crab', taille: 'Shell 3 to 4 cm', regime: 'Small animals, debris from the shore',
    texte: 'Sand-coloured, it spends the day at the bottom of a burrow. At night, it comes out onto the beach and runs ' +
      'between the waves in search of food.',
    fait: 'Its eyes end in small horns. It runs very fast, up to about 2 m per second, and makes sounds by rubbing its ' +
      'big claw to defend its burrow.' },
};

export const QUIZ_EN = {
  est: [
    { q: 'How do indri families mark their territory every morning?', choix: ['By singing together', 'By drumming on tree trunks', 'By leaving scent marks'] },
    { q: 'The traveller’s tree is a close relative of…', choix: ['the palm tree', 'the banana plant', 'the baobab'] },
    { q: 'What does the aye-aye use to find grubs under the bark?', choix: ['Its long tongue', 'A very long, thin finger', 'Only its teeth'] },
  ],
  hautes: [
    { q: 'What does “mihinam-bary” mean in Malagasy?', choix: ['To eat rice, that is, to have a meal', 'To plant rice', 'To go to the rice field'] },
    { q: 'What is the silk of the landibe, the wild silkworm, used for?', choix: ['Making fishing nets', 'Weaving lambamena, the shrouds of the dead', 'Making paper'] },
    { q: 'How does the streaked tenrec guide its young?', choix: ['By whistling', 'By tapping the ground', 'By rubbing the quills on its back'] },
  ],
  tsingy: [
    { q: 'What does “tsingy” mean?', choix: ['Where one cannot walk barefoot', 'The singing stone', 'The grey forest'] },
    { q: 'How does the sifaka move on the ground?', choix: ['On all fours', 'Upright, in small sideways hops', 'It never comes down'] },
    { q: 'What do the spines of the armoured leaf chameleon hide?', choix: ['Bone', 'Venom', 'Water'] },
  ],
  baobabs: [
    { q: 'How many baobab species grow naturally only in Madagascar (out of 8 in the world)?', choix: ['2', '6', '8'] },
    { q: 'What does “Renala”, the Malagasy name of the baobab, mean?', choix: ['Mother of the forest', 'Upside-down tree', 'Grandfather'] },
    { q: 'Why can the fosa climb down a trunk head first?', choix: ['Its claws are sticky', 'Its ankles are very flexible', 'It slides down'] },
  ],
  sud: [
    { q: 'How long can the radiated tortoise live?', choix: ['About 30 years', 'More than 100 years', 'About 10 years'] },
    { q: 'The octopus tree belongs to a group of plants…', choix: ['found only in Madagascar', 'that came from America', 'of cacti'] },
    { q: 'How do male ring-tailed lemurs fight each other?', choix: ['In “stink fights” with their tails', 'By singing', 'By chasing each other in the water'] },
  ],
  lagon: [
    { q: 'Why do humpback whales come to Sainte-Marie?', choix: ['To give birth and mate', 'To hunt krill', 'To escape orcas'] },
    { q: 'What decides the sex of baby green turtles?', choix: ['The moon', 'The temperature of the sand', 'The size of the egg'] },
    { q: 'What happens when the sea gets too warm for corals?', choix: ['They grow faster', 'They turn white', 'They move elsewhere'] },
  ],
};

// source titles: proper names stay as they are; the French words around them are translated
const SOURCE_TITLES = {
  'Natural History Museum, Londres (2021)': 'Natural History Museum, London (2021)',
  'Jardin botanique de l’université de Cambridge': 'Cambridge University Botanic Garden',
  'Kew, liste CITES des orchidées (2022)': 'Kew, CITES orchid checklist (2022)',
  'Zoo de San Diego, fiche aye-aye': 'San Diego Zoo, aye-aye fact sheet',
  'Rice, revue scientifique (2021)': 'Rice, scientific journal (2021)',
  'Malaisse et al., Les vers à soie malgaches (Univ. de Liège)': 'Malaisse et al., Malagasy silkworms (Univ. of Liège)',
  'La filière de la soie sauvage, Univ. de Liège': 'The wild silk industry, Univ. of Liège',
  'La soie de landibe, Univ. de Liège': 'Landibe silk, Univ. of Liège',
  'Plan d’action Mantella cowanii 2021-2025 (UICN SSC)': 'Mantella cowanii action plan 2021-2025 (IUCN SSC)',
  'CITES, examen périodique (Madagascar, 2015)': 'CITES, periodic review (Madagascar, 2015)',
  'CITES, liste des Pachypodium (Kew, 2024)': 'CITES, Pachypodium checklist (Kew, 2024)',
  'CITES, liste de référence Pachypodium (2024)': 'CITES, Pachypodium reference checklist (2024)',
  'UNESCO, Centre du patrimoine mondial': 'UNESCO World Heritage Centre',
  'Duke Lemur Center, évaluations UICN 2020': 'Duke Lemur Center, 2020 IUCN assessments',
  'Duke Lemur Center, fiche propithèque': 'Duke Lemur Center, sifaka fact sheet',
  'CITES, proposition CoP12 Prop. 56 (2002)': 'CITES, proposal CoP12 Prop. 56 (2002)',
  'Wan et al., Nature 2024 – L’essor des baobabs à Madagascar': 'Wan et al., Nature 2024 – The rise of baobabs in Madagascar',
  'Kitony et al., Nature Communications 2024 – génome du baobab': 'Kitony et al., Nature Communications 2024 – baobab genome',
  'Patrut et al. 2015 – Datation des grands baobabs de Grandidier (CIRAD)': 'Patrut et al. 2015 – Dating large Grandidier’s baobabs (CIRAD)',
  'AMNH (Ology) – Tortue radiée': 'AMNH (Ology) – Radiated tortoise',
  'CITES CoP13 – Proposition d’inscription du genre Langaha': 'CITES CoP13 – Proposal to list the genus Langaha',
  'DOC Nouvelle-Zélande – coraux à la CITES': 'DOC New Zealand – corals in CITES',
  'DOSITS – sons des crabes fantômes': 'DOSITS – ghost crab sounds',
  'D’Cruze 2008 – Envenimation par Langaha (DOAJ)': 'D’Cruze 2008 – Envenomation by Langaha (DOAJ)',
  'Duke Lemur Center – Maki catta': 'Duke Lemur Center – Ring-tailed lemur',
  'FAO – Mangroves de Madagascar': 'FAO – Mangroves of Madagascar',
  'Fourmanoir 1954 – Crabes de la côte ouest de Madagascar': 'Fourmanoir 1954 – Crabs of the west coast of Madagascar',
  'Guide CITES d’identification des plantes succulentes': 'CITES identification guide to succulent plants',
  'Guinness World Records – tortues les plus âgées': 'Guinness World Records – oldest tortoises',
  'ICRAF – fiche Rhizophora mucronata': 'ICRAF – Rhizophora mucronata fact sheet',
  'Kew, Plants of the World Online – genre Portulacaria (Didiereaceae)': 'Kew, Plants of the World Online – genus Portulacaria (Didiereaceae)',
  'Lauvergne & Souvenir Zafindrajaona 1992 – Biométrie du zébu malgache': 'Lauvergne & Souvenir Zafindrajaona 1992 – Biometrics of the Malagasy zebu',
  'Magnier et al. 2022 – Histoire génétique des bovins de Madagascar (G3)': 'Magnier et al. 2022 – Genetic history of Madagascar’s cattle (G3)',
  'Malagasyword – noms malgaches de Rhizophora': 'Malagasyword – Malagasy names of Rhizophora',
  'Marine Megafauna Foundation – Requins-baleines de Madagascar': 'Marine Megafauna Foundation – Whale sharks of Madagascar',
  'Mongabay (bilan UICN 2014)': 'Mongabay (2014 IUCN review)',
  'NOAA CoRIS – Qu’est-ce qu’un corail ?': 'NOAA CoRIS – What is a coral?',
  'NOAA Fisheries – Baleine à bosse': 'NOAA Fisheries – Humpback whale',
  'NOAA Fisheries – Tortue verte': 'NOAA Fisheries – Green turtle',
  'NOAA Ocean Service – blanchissement': 'NOAA Ocean Service – bleaching',
  'New England Primate Conservancy – Lépilémur à pieds blancs': 'New England Primate Conservancy – White-footed sportive lemur',
  'PROTA (Pl@ntUse) – Aloe vaombe et autres aloès malgaches': 'PROTA (Pl@ntUse) – Aloe vaombe and other Malagasy aloes',
  'Polidoro et al. 2010, PLoS ONE (Liste rouge des mangroves)': 'Polidoro et al. 2010, PLoS ONE (mangrove Red List)',
  'Primate Info Net (Univ. Wisconsin) – fiche maki catta': 'Primate Info Net (Univ. Wisconsin) – ring-tailed lemur fact sheet',
  'Primate Info Net – Microcèbes': 'Primate Info Net – Mouse lemurs',
  'Primate Info Net, université du Wisconsin': 'Primate Info Net, University of Wisconsin',
  'Rakotoarisoa et al. 2014 – statut de conservation des aloès de Madagascar': 'Rakotoarisoa et al. 2014 – conservation status of Madagascar’s aloes',
  'Saisho 2016 – Baleines à Sainte-Marie (Univ. La Réunion)': 'Saisho 2016 – Whales at Sainte-Marie (Univ. of La Réunion)',
  'San Diego Zoo Wildlife Alliance – fiche Fossa': 'San Diego Zoo Wildlife Alliance – Fossa fact sheet',
  'Starkey & Rasamoela – Moyens de transport intermédiaires à Madagascar (PIARC)': 'Starkey & Rasamoela – Intermediate means of transport in Madagascar (PIARC)',
  'Tingle 2012 – Écologie comportementale (Herp. Cons. Biol.)': 'Tingle 2012 – Behavioural ecology (Herp. Cons. Biol.)',
  'UICN – mise à jour de la Liste rouge, oct. 2025': 'IUCN – Red List update, Oct. 2025',
  'UICN, groupe cétacés – évaluations 2018': 'IUCN, cetacean group – 2018 assessments',
  'Université de Floride (IFAS)': 'University of Florida (IFAS)',
  'Voices in the Sea (UC San Diego) – chant': 'Voices in the Sea (UC San Diego) – song',
  'Évaluation Liste rouge UICN – Astrochelys radiata (Chelonian Research Monographs)': 'IUCN Red List assessment – Astrochelys radiata (Chelonian Research Monographs)',
  'Burrows & Hoyle 1973, J. Exp. Biol. (course)': 'Burrows & Hoyle 1973, J. Exp. Biol. (running)',
  'FMI, « Rice Production in Madagascar » (2025)': 'IMF, “Rice Production in Madagascar” (2025)',
  'Musée Koenig (ZFMK), Bonn': 'Museum Koenig (ZFMK), Bonn',
  'Janssen et Rakotondrainibe, Adansonia (2008)': 'Janssen and Rakotondrainibe, Adansonia (2008)',
};
export function sourceTitleEN(t) {
  if (SOURCE_TITLES[t]) return SOURCE_TITLES[t];
  return t.replace(/^Liste rouge UICN/, 'IUCN Red List').replace(/, publiée /, ', published ').replace(/\bUICN\b/g, 'IUCN');
}
