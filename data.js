// Contenu éditorial : les régions et les espèces de l'île. Les positions 3D (x, z) sont relatives au centre de la
// région ; scene.js y place la pièce de papier correspondante (clé `piece`).

export const ISLAND = {
  intro: "Séparée de l'Inde il y a environ 88 millions d'années, Madagascar, quatrième plus grande île du monde, a " +
    "fait évoluer seule sa faune et sa flore. Près de 90 % de ses espèces ne vivent nulle part ailleurs. " +
    "Ouvrez le livre, choisissez une région, puis touchez les pièces de papier pour remplir votre carnet.",
};

// map : position sur la mini-carte (longitude, latitude)
export const REGIONS = [
  { id: 'est', nom: 'Forêt humide de l’Est', lieu: 'Andasibe-Mantadia', x: 30, z: -16, map: [48.45, -18.9],
    texte: "Brumes, lianes et fougères géantes : sur la falaise orientale, l'alizé chargé d'humidité nourrit une forêt " +
      "dense où chantent les indris. C'est le domaine des caméléons, des orchidées et des lémuriens nocturnes." },
  { id: 'tsingy', nom: 'Tsingy de Bemaraha', lieu: 'Ouest, patrimoine mondial', x: -28, z: -26, map: [44.75, -18.7],
    texte: "Une cathédrale de calcaire taillée par la pluie : des aiguilles grises tranchantes comme des lames, des " +
      "gorges profondes et des forêts sèches suspendues où bondissent les propithèques blancs." },
  { id: 'baobabs', nom: 'Allée des Baobabs', lieu: 'Menabe, près de Morondava', x: -26, z: 14, map: [44.4, -20.25],
    texte: "Sur la piste de latérite rouge, les baobabs de Grandidier se dressent comme des colonnes. Les charrettes à " +
      "zébus y passent au soleil couchant, et la fosa chasse dans les forêts sèches voisines." },
  { id: 'sud', nom: 'Forêt épineuse du Sud', lieu: 'Berenty, Ifaty', x: 18, z: 30, map: [45.4, -24.3],
    texte: "Le pays le plus sec de l'île : arbres-pieuvres hérissés d'épines, aloès et euphorbes. Plus de 90 % des " +
      "plantes y sont endémiques. Les makis prennent le soleil et la tortue radiée broute entre les buissons." },
];

// statut : code UICN (LC, NT, VU, EN, CR) ou autre mention (CITES, UNESCO, DOM)
export const STATUTS = {
  LC: { code: 'LC', label: 'Préoccupation mineure', color: '#6f8f4e' },
  NT: { code: 'NT', label: 'Quasi menacé', color: '#9a9a3e' },
  VU: { code: 'VU', label: 'Vulnérable', color: '#c99a2e' },
  EN: { code: 'EN', label: 'En danger', color: '#c4692f' },
  CR: { code: 'CR', label: 'En danger critique', color: '#a8402c' },
  CITES: { code: 'II', label: 'Protégée (CITES annexe II)', color: '#5e8a86' },
  UNESCO: { code: '★', label: 'Patrimoine mondial UNESCO (1990)', color: '#5e8a86' },
  DOM: { code: '—', label: 'Animal domestique', color: '#8a7a62' },
};

export const SPECIES = [
  // ---- Est ----------------------------------------------------------------------------------------------------------
  { id: 'indri', region: 'est', type: 'faune', piece: 'indri', at: [-4.5, 3], nom: 'Indri', malgache: 'Babakoto',
    latin: 'Indri indri', statut: 'CR', taille: '64–72 cm, 6 à 9,5 kg', regime: 'Feuilles, graines, fleurs',
    texte: "Le plus grand des lémuriens vivants. Noir et crème, presque sans queue, il vit en petits groupes familiaux " +
      "dans la canopée et se déplace par grands bonds verticaux d'un tronc à l'autre.",
    fait: "Chaque matin, les familles d'indris chantent en chœur : leur plainte mélodieuse s'entend à plus de 2 km. " +
      "Aucun indri n'a jamais survécu longtemps en captivité." },
  { id: 'parson', region: 'est', type: 'faune', piece: 'chameleon', at: [1.5, 6], nom: 'Caméléon de Parson', malgache: null,
    latin: 'Calumma parsonii', statut: 'NT', taille: 'Jusqu’à 68 cm', regime: 'Insectes, petits vertébrés',
    texte: "Un des plus grands caméléons du monde, vert turquoise aux lèvres jaunes. Lent et discret, il passe sa vie " +
      "dans les branches et peut rester des heures immobile.",
    fait: "Madagascar abrite à elle seule près de la moitié des espèces de caméléons de la planète. Leurs yeux " +
      "bougent indépendamment et leur langue est plus longue que leur corps." },
  { id: 'ravinala', region: 'est', type: 'flore', piece: 'ravinala', at: [-9.5, -2], nom: 'Arbre du voyageur', malgache: 'Ravinala',
    latin: 'Ravenala madagascariensis', statut: 'LC', taille: '7 à 15 m', regime: '—',
    texte: "Son immense éventail de feuilles en forme de pagaies est devenu l'emblème de l'île. Ce n'est pas un " +
      "palmier mais un proche parent du bananier.",
    fait: "La base de ses feuilles retient l'eau de pluie, d'où son nom d'« arbre du voyageur ». Ses graines sont " +
      "enveloppées d'une pulpe d'un bleu vif, et ce sont des lémuriens qui pollinisent ses fleurs." },
  { id: 'orchidee', region: 'est', type: 'flore', piece: 'orchid', at: [6.5, 4.5], nom: 'Orchidée comète', malgache: null,
    latin: 'Angraecum sesquipedale', statut: 'CITES', taille: 'Éperon de 20 à 35 cm', regime: '—',
    texte: "Grande étoile cireuse d'un blanc crème, parfumée la nuit. Son nectar se cache au fond d'un éperon " +
      "vertigineux, long comme un avant-bras.",
    fait: "En 1862, Darwin prédit qu'un papillon à trompe géante devait la polliniser. On le découvrit en 1903 : " +
      "le sphinx Xanthopan praedicta, dont la trompe mesure plus de 25 cm." },
  { id: 'fougere', region: 'est', type: 'flore', piece: 'fern', at: [9.5, -3], nom: 'Fougère arborescente', malgache: 'Fanjana',
    latin: 'Cyathea sp.', statut: 'CITES', taille: 'Plus de 10 m', regime: '—',
    texte: "Un tronc fin couvert d'écailles, couronné d'une rosace de frondes immenses. On la croise dans les " +
      "vallons humides et les bords de rivières de la forêt de l'Est.",
    fait: "Les fougères arborescentes existaient déjà au temps des dinosaures : un fossile vivant au cœur de la " +
      "forêt malgache." },
  { id: 'ayeaye', region: 'est', type: 'faune', piece: 'ayeaye', at: [-1, -1.5], nuit: true, nom: 'Aye-aye', malgache: 'Hay-hay',
    latin: 'Daubentonia madagascariensis', statut: 'EN', taille: '30–37 cm + queue de 45 cm', regime: 'Larves, graines, fruits',
    texte: "Lémurien nocturne aux grandes oreilles et aux yeux d'ambre. Il tapote l'écorce de son long doigt " +
      "majeur, écoute les galeries de larves, puis ronge le bois pour les attraper.",
    fait: "Ses incisives poussent toute sa vie, si bien qu'on l'a d'abord classé parmi les rongeurs. Dans certaines " +
      "régions, un fady (interdit) en fait un animal de mauvais augure." },
  { id: 'uroplatus', region: 'est', type: 'faune', piece: 'uroplatus', at: [4, 8.5], cache: true,
    indice: "Une feuille morte qui a des yeux… Cherchez une branche sèche au premier plan, au pied d’une touffe de fougères.",
    nom: 'Gecko à queue feuille', malgache: null,
    latin: 'Uroplatus phantasticus', statut: 'LC', taille: '6,5–9 cm queue comprise', regime: 'Insectes',
    texte: "Le jour, il dort la tête en bas parmi les feuilles sèches, pattes plaquées contre la branche. Sa queue " +
      "aplatie, échancrée et nervurée imite à la perfection une feuille morte rongée. La nuit, il chasse les insectes.",
    fait: "Il n'a pas de paupières : pour nettoyer ses grands yeux, il les lèche avec sa langue. On l'appelle aussi " +
      "« gecko satanique » à cause des petites cornes au-dessus de ses yeux." },
  // ---- Tsingy -------------------------------------------------------------------------------------------------------
  { id: 'tsingy', region: 'tsingy', type: 'paysage', piece: 'tsingyLandmark', at: [0, -5], nom: 'Les Tsingy', malgache: 'Tsingy',
    latin: 'Karst calcaire', statut: 'UNESCO', taille: 'Aiguilles jusqu’à 70 m', regime: '—',
    texte: "Une forêt de pierre : la pluie a dissous le calcaire pendant des millions d'années et sculpté des " +
      "lames, des canyons et des grottes. Ponts de singe et échelles permettent de les traverser.",
    fait: "« Tsingy » signifierait « là où l'on ne peut pas marcher pieds nus ». Le parc de Bemaraha est inscrit " +
      "au patrimoine mondial de l'UNESCO depuis 1990." },
  { id: 'decken', region: 'tsingy', type: 'faune', piece: 'sifaka', at: [-5, 3.5], nom: 'Propithèque de Decken', malgache: 'Sifaka',
    latin: 'Propithecus deckenii', statut: 'CR', taille: '42–48 cm, 3 à 4,5 kg', regime: 'Feuilles, fruits, fleurs',
    texte: "Un lémurien d'un blanc presque pur au visage noir. Il vit dans les forêts sèches entre les aiguilles " +
      "et s'agrippe aux parois de calcaire brûlantes sans difficulté.",
    fait: "Au sol, les propithèques avancent debout par petits bonds de côté, comme s'ils dansaient. Dans les arbres, " +
      "ils franchissent jusqu'à 10 m d'un seul saut." },
  { id: 'pachypodium', region: 'tsingy', type: 'flore', piece: 'pachypodium', at: [5.5, 4], nom: 'Pachypodium', malgache: null,
    latin: 'Pachypodium lamerei', statut: 'CITES', taille: 'Jusqu’à 6 m', regime: '—',
    texte: "Surnommé « palmier de Madagascar » sans en être un : son tronc gonflé, hérissé d'épines groupées par " +
      "trois, porte un bouquet de feuilles et de grandes fleurs blanches parfumées.",
    fait: "Son tronc charnu stocke l'eau, ce qui lui permet de survivre aux longs mois secs accroché aux rochers." },
  { id: 'brookesia', region: 'tsingy', type: 'faune', piece: 'brookesia', at: [1.5, 7.5], cache: true,
    indice: "Un caillou épineux qui cligne de l'œil. Regardez les blocs de calcaire au pied des aiguilles, devant la scène.",
    nom: 'Caméléon nain armé', malgache: null,
    latin: 'Brookesia perarmata', statut: 'EN', taille: 'Jusqu’à 10–11 cm', regime: 'Petits insectes',
    texte: "Ce petit caméléon brun-gris ne vit que dans les Tsingy de Bemaraha. Il marche lentement dans la litière " +
      "de feuilles au pied des rochers, et ses rangées d'épines sur le dos et les flancs lui font une armure.",
    fait: "En cas de danger, il se laisse tomber au sol, replie les pattes et fait le mort : immobile, il ressemble " +
      "à un morceau de bois ou de calcaire." },
  // ---- Baobabs ------------------------------------------------------------------------------------------------------
  { id: 'baobab', region: 'baobabs', type: 'flore', piece: 'baobabHero', at: [3.6, -2], nom: 'Baobab de Grandidier', malgache: 'Renala',
    latin: 'Adansonia grandidieri', statut: 'EN', taille: 'Jusqu’à 30 m, tronc de 3 m', regime: '—',
    texte: "Le plus majestueux des baobabs : un fût lisse et rougeâtre, droit comme une colonne, coiffé d'une " +
      "couronne plate. Certains arbres de l'Allée auraient plus de 800 ans.",
    fait: "Sur les 8 espèces de baobabs au monde, 6 ne poussent qu'à Madagascar. « Renala » signifie « mère de la " +
      "forêt » ; le tronc stocke l'eau pour la saison sèche." },
  { id: 'zebu', region: 'baobabs', type: 'faune', piece: 'zebu', at: [-1.2, 5.5], nom: 'Zébu', malgache: 'Omby',
    latin: 'Bos taurus indicus', statut: 'DOM', taille: '1,2 à 1,4 m au garrot', regime: 'Herbes',
    texte: "Reconnaissable à sa bosse et à ses cornes en lyre, le zébu tire les charrettes, laboure les rizières " +
      "et accompagne toute la vie rurale malgache.",
    fait: "Arrivé sur l'île il y a environ un millénaire, il est un symbole de richesse et de prestige ; on l'offre " +
      "lors des grandes cérémonies familiales." },
  { id: 'fosa', region: 'baobabs', type: 'faune', piece: 'fossa', at: [7.5, 4.5], nom: 'Fosa', malgache: 'Fosa',
    latin: 'Cryptoprocta ferox', statut: 'VU', taille: '70–80 cm + queue aussi longue', regime: 'Lémuriens, petits animaux',
    texte: "Le plus grand carnivore de l'île, souple comme un puma miniature. Il chasse de jour comme de nuit, au " +
      "sol et dans les arbres, et les lémuriens forment plus de la moitié de ses proies.",
    fait: "Ses chevilles pivotent : il peut descendre d'un tronc la tête la première, comme un écureuil. Il " +
      "appartient à une famille de carnivores qu'on ne trouve qu'à Madagascar." },
  { id: 'microcebe', region: 'baobabs', type: 'faune', piece: 'microcebe', at: [-6.5, 0.5], nuit: true,
    nom: 'Microcèbe de Mme Berthe', malgache: 'Tsidy',
    latin: 'Microcebus berthae', statut: 'EN', taille: '9–10 cm + queue de 13 cm, environ 30 g', regime: 'Sécrétions d’insectes, insectes, fruits, gomme',
    texte: "Le plus petit primate du monde ne vit que dans les forêts sèches du Menabe, autour de Kirindy. Il dort " +
      "le jour dans un creux d'arbre et sort à la nuit tombée, bondissant de branche en branche.",
    fait: "Il tiendrait dans une tasse à café. Ses grands yeux réfléchissent la lumière : c'est souvent ainsi, à la " +
      "lampe frontale, que les guides le repèrent." },
  { id: 'langaha', region: 'baobabs', type: 'faune', piece: 'langaha', at: [10.5, 0], cache: true,
    indice: "Une brindille qui pend bizarrement d'une tige, à droite de la scène, non loin de la fosa.",
    nom: 'Serpent à nez de feuille', malgache: null,
    latin: 'Langaha madagascariensis', statut: 'LC', taille: 'Environ 1 m', regime: 'Lézards, surtout',
    texte: "Fin comme une liane, il reste immobile des heures, pendu à une branche, en attendant qu'un lézard passe. " +
      "Sa couleur brune et son corps rigide le font passer pour une brindille.",
    fait: "Le mâle et la femelle ne se ressemblent pas : le mâle a le museau long et pointu, la femelle un museau " +
      "élargi en forme de feuille dentelée. Son venin est faible et sans danger pour l'homme." },
  // ---- Sud ----------------------------------------------------------------------------------------------------------
  { id: 'catta', region: 'sud', type: 'faune', piece: 'catta', at: [-3.5, 4.5], nom: 'Maki catta', malgache: 'Maky',
    latin: 'Lemur catta', statut: 'EN', taille: '39–46 cm + queue de 56–63 cm', regime: 'Fruits, feuilles, fleurs',
    texte: "Le lémurien à queue annelée vit en troupes menées par les femelles. Plus terrestre que ses cousins, il " +
      "parcourt le bush épineux, la queue dressée comme un étendard.",
    fait: "Le matin, les makis s'assoient bras écartés face au soleil pour se réchauffer. Pendant les « combats " +
      "d'odeurs », les mâles imprègnent leur queue de parfum et l'agitent vers leurs rivaux." },
  { id: 'tortue', region: 'sud', type: 'faune', piece: 'tortoise', at: [3, 6], nom: 'Tortue radiée', malgache: 'Sokake',
    latin: 'Astrochelys radiata', statut: 'CR', taille: 'Carapace jusqu’à 40 cm', regime: 'Herbes, fruits, cactus',
    texte: "Chaque écaille de sa carapace bombée porte une étoile jaune dessinée sur fond sombre. Elle broute " +
      "lentement entre les buissons du Sud aride.",
    fait: "Elle peut vivre plus de 100 ans : la célèbre Tu'i Malila aurait atteint 188 ans. Le braconnage l'a rendue " +
      "très rare ; des fady locaux interdisent pourtant de la toucher." },
  { id: 'didierea', region: 'sud', type: 'flore', piece: 'didierea', at: [-8, -2.5], nom: 'Arbre-pieuvre', malgache: null,
    latin: 'Didierea madagascariensis', statut: 'CITES', taille: '4 à 6 m', regime: '—',
    texte: "Ses tiges grises ondulent comme des tentacules couverts d'épines et de petites feuilles alignées. Il " +
      "appartient aux Didiéréacées, une famille de plantes qui n'existe qu'à Madagascar.",
    fait: "Pendant la saison sèche, il perd ses feuilles et ne garde que ses épines : une adaptation parfaite à la " +
      "forêt épineuse, l'un des milieux les plus singuliers de la planète." },
  { id: 'aloe', region: 'sud', type: 'flore', piece: 'aloeHero', at: [8.5, 1], nom: 'Aloès du Sud', malgache: 'Vahona',
    latin: 'Aloe divaricata', statut: 'CITES', taille: 'Jusqu’à 6 m', regime: '—',
    texte: "Des rosettes de feuilles épaisses et dentées, d'où jaillissent en hiver des grappes de fleurs orange " +
      "corail visitées par les souïmangas, petits oiseaux nectarivores.",
    fait: "Madagascar compte plus de 130 espèces d'aloès, presque toutes endémiques. Leur sève est utilisée en " +
      "médecine traditionnelle." },
  { id: 'lepilemur', region: 'sud', type: 'faune', piece: 'lepilemur', at: [0.5, -1.5], nuit: true,
    nom: 'Lépilémur à pieds blancs', malgache: null,
    latin: 'Lepilemur leucopus', statut: 'EN', taille: '25 cm + queue de 25 cm, environ 600 g', regime: 'Feuilles, fleurs',
    texte: "Le jour, il somnole accroché à la verticale d'un arbre épineux ou caché dans une fourche. La nuit, il " +
      "bondit de tronc en tronc et broute les feuilles des didiereas, pourtant protégées par de longues épines.",
    fait: "Les feuilles sont pauvres en énergie : pour en vivre, il bouge le moins possible et passe une grande " +
      "partie de la nuit immobile, à surveiller son petit territoire." },
];
