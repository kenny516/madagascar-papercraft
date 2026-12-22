// Contenu éditorial : les régions et les espèces de l'île. Les positions 3D (x, z) sont relatives au centre de la
// région ; scene.js y place la pièce de papier correspondante (clé `piece`).
// La version anglaise est dans data.en.js : elle remplace les textes ci-dessous quand le livre est en anglais.
import { LANG } from './i18n.js';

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
  { id: 'hautes', nom: 'Hautes Terres centrales', lieu: 'Antsirabe, Ambositra, Itremo', x: -3, z: -6, map: [47.0, -19.9],
    texte: "Le cœur de l'île, le plus souvent au-dessus de 1 000 m d'altitude : collines de latérite, rizières en " +
      "gradins et villages de maisons en brique rouge. Dans les bois de tapia vit un ver à soie sauvage, et les " +
      "ruisseaux de montagne abritent des grenouilles rares qui ne vivent que là." },
  { id: 'tsingy', nom: 'Tsingy de Bemaraha', lieu: 'Ouest, patrimoine mondial', x: -28, z: -26, map: [44.75, -18.7],
    texte: "Une cathédrale de calcaire sculptée par l'eau : des aiguilles grises tranchantes comme des lames, des " +
      "gorges profondes et des forêts sèches suspendues où bondissent les propithèques blancs." },
  { id: 'baobabs', nom: 'Allée des Baobabs', lieu: 'Menabe, près de Morondava', x: -26, z: 14, map: [44.4, -20.25],
    texte: "Sur la piste de latérite rouge, les baobabs de Grandidier se dressent comme des colonnes. Les charrettes à " +
      "zébus y passent au soleil couchant, et la fosa chasse dans les forêts sèches voisines." },
  { id: 'sud', nom: 'Forêt épineuse du Sud', lieu: 'Berenty, Ifaty', x: 18, z: 30, map: [45.4, -24.3],
    texte: "Un pays très sec, qui reçoit souvent moins de 500 mm de pluie par an : arbres-pieuvres hérissés d'épines, aloès et euphorbes. Plus de 90 % des " +
      "plantes y sont endémiques. Les makis prennent le soleil et la tortue radiée broute entre les buissons." },
  { id: 'lagon', nom: 'Côte et lagon', lieu: 'Sainte-Marie, Nosy Be', x: 60, z: 14, map: [49.85, -16.9],
    texte: "Près de 5 000 km de côtes : mangroves, plages de sable blanc et récifs coralliens. De juillet à septembre, " +
      "les baleines à bosse viennent mettre bas dans le canal de Sainte-Marie, et les pirogues à balancier glissent sur le lagon." },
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
  NE: { code: 'NE', label: 'Non évalué par l’UICN', color: '#8a8a7a' },
  CULT: { code: '—', label: 'Plante cultivée', color: '#8a7a62' },
};

export const SPECIES = [
  // ---- Est ----------------------------------------------------------------------------------------------------------
  { id: 'indri', region: 'est', type: 'faune', piece: 'indri', at: [-4.5, 3], nom: 'Indri', malgache: 'Babakoto',
    latin: 'Indri indri', statut: 'CR', taille: '60–90 cm, 6 à 9,5 kg', regime: 'Feuilles, graines, fleurs',
    texte: "Le plus grand des lémuriens vivants. Noir et blanc, presque sans queue, il vit en petits groupes familiaux " +
      "dans la canopée et se déplace par grands bonds verticaux d'un tronc à l'autre.",
    fait: "Chaque matin, les familles d'indris chantent en chœur : leur plainte mélodieuse s'entend à plus de 2 km. " +
      "Aucun indri n'a jamais survécu longtemps en captivité." },
  { id: 'parson', region: 'est', type: 'faune', piece: 'chameleon', at: [1.5, 6], nom: 'Caméléon de Parson', malgache: null,
    latin: 'Calumma parsonii', statut: 'NT', taille: 'Jusqu’à 68 cm', regime: 'Insectes, petits vertébrés',
    texte: "Un des plus grands caméléons du monde, vert, aux yeux orangés. Lent et discret, il passe sa vie " +
      "dans les branches et peut rester longtemps immobile à l'affût.",
    fait: "Madagascar abrite à elle seule près de la moitié des espèces de caméléons de la planète. Leurs yeux " +
      "bougent indépendamment et leur langue est plus longue que leur corps." },
  { id: 'ravinala', region: 'est', type: 'flore', piece: 'ravinala', at: [-9.5, -2], nom: 'Arbre du voyageur', malgache: 'Ravinala',
    latin: 'Ravenala madagascariensis', statut: 'LC', taille: '6 à 12 m', regime: '—',
    texte: "Son immense éventail de feuilles en forme de pagaies est devenu l'emblème de l'île. Ce n'est pas un " +
      "palmier mais un proche parent du bananier.",
    fait: "La base de ses feuilles retient l'eau de pluie, d'où son nom d'« arbre du voyageur ». Ses graines sont " +
      "enveloppées d'une pulpe d'un bleu vif, et ce sont des lémuriens qui pollinisent ses fleurs." },
  { id: 'orchidee', region: 'est', type: 'flore', piece: 'orchid', at: [6.5, 4.5], nom: 'Orchidée comète', malgache: null,
    latin: 'Angraecum sesquipedale', statut: 'CITES', taille: 'Éperon d’environ 30 cm, jusqu’à 45 cm', regime: '—',
    texte: "Grande étoile cireuse d'un blanc crème, parfumée la nuit. Son nectar se cache au fond d'un éperon " +
      "vertigineux, long comme un avant-bras.",
    fait: "En 1862, Darwin prédit qu'un papillon à trompe géante devait la polliniser. On le découvrit en 1903 : " +
      "le sphinx Xanthopan praedicta, dont la trompe peut atteindre 28 cm." },
  { id: 'fougere', region: 'est', type: 'flore', piece: 'fern', at: [9.5, -3], nom: 'Fougère arborescente', malgache: 'Fanjana',
    latin: 'Cyathea sp.', statut: 'CITES', taille: 'Plus de 10 m', regime: '—',
    texte: "Un tronc fin, souvent couvert d'écailles ou d'épines, couronné d'une rosace de frondes immenses. On la croise dans les " +
      "vallons humides et les bords de rivières de la forêt de l'Est.",
    fait: "Les fougères arborescentes existaient déjà au temps des dinosaures : une lignée très ancienne au cœur de la " +
      "forêt malgache." },
  { id: 'ayeaye', region: 'est', type: 'faune', piece: 'ayeaye', at: [-1, -1.5], nuit: true, nom: 'Aye-aye', malgache: 'Hay-hay',
    latin: 'Daubentonia madagascariensis', statut: 'EN', taille: '30–37 cm + queue de 44 à 53 cm', regime: 'Larves, graines, fruits',
    texte: "Lémurien nocturne aux grandes oreilles et aux yeux d'ambre. Il tapote l'écorce de son long doigt " +
      "majeur, écoute les galeries de larves, puis ronge le bois pour les attraper.",
    fait: "Ses incisives poussent toute sa vie, si bien qu'on l'a d'abord classé parmi les rongeurs. Dans certaines " +
      "régions, un fady (interdit) en fait un animal de mauvais augure." },
  { id: 'uroplatus', region: 'est', type: 'faune', piece: 'uroplatus', at: [4, 8.5], cache: true,
    indice: "Une feuille morte qui a des yeux… Cherchez une branche sèche au premier plan, au pied d’une touffe de fougères.",
    nom: 'Gecko à queue feuille', malgache: null,
    latin: 'Uroplatus phantasticus', statut: 'LC', taille: 'Jusqu’à 9 cm queue comprise', regime: 'Insectes',
    texte: "Le jour, il dort immobile parmi les feuilles sèches, à faible hauteur. Sa queue " +
      "aplatie, échancrée et nervurée imite à la perfection une feuille morte rongée. La nuit, il chasse les insectes.",
    fait: "Il n'a pas de paupières : pour nettoyer ses grands yeux, il les lèche avec sa langue. On l'appelle aussi " +
      "« gecko satanique » à cause des petites cornes au-dessus de ses yeux." },
  // ---- Hautes Terres centrales -------------------------------------------------------------------------------------
  { id: 'rizieres', region: 'hautes', type: 'paysage', piece: 'terraces', at: [0, -6], nom: 'Rizières en terrasses', malgache: 'Tanimbary',
    latin: 'Oryza sativa (riz)', statut: 'CULT', taille: '—', regime: '—',
    texte: "Le riz est la base des repas malgaches. Sur les Hautes Terres, autour d'Antananarivo, d'Antsirabe ou de " +
      "Fianarantsoa, les collines sont taillées en gradins pour retenir l'eau des rizières.",
    fait: "Un Malgache mange en moyenne environ 150 kg de riz par an, et le riz fournit plus de la moitié des calories " +
      "de la journée. En malgache, « prendre un repas » se dit d'ailleurs « mihinam-bary » : manger du riz." },
  { id: 'tapia', region: 'hautes', type: 'flore', piece: 'tapia', at: [-7, -0.5], nom: 'Tapia', malgache: 'Tapia',
    latin: 'Uapaca bojeri', statut: 'LC', taille: '5 à 7 m, parfois jusqu’à 12 m', regime: '—',
    texte: "Ce petit arbre trapu forme des bois clairs sur les pentes des Hautes Terres, entre 500 et 1 800 m " +
      "d'altitude. Son écorce épaisse lui permet de survivre aux feux de brousse qui balaient les collines.",
    fait: "Ses fruits, les voan'tapia, sont comestibles. La coutume veut qu'on les ramasse une fois tombés : les " +
      "cueillir sur l'arbre est fady, c'est-à-dire interdit." },
  { id: 'landibe', region: 'hautes', type: 'faune', piece: 'landibe', at: [-4.6, 2.6], cache: true,
    indice: "Deux petits cocons gris pendent d'un rameau, au pied du tapia, à gauche de la scène.",
    nom: 'Landibe, le ver à soie sauvage', malgache: 'Landibe',
    latin: 'Borocera cajani', statut: 'NE', taille: '—', regime: 'Feuilles, surtout de tapia (chenille)',
    texte: "Ce papillon de nuit est un ver à soie sauvage : sa chenille vit surtout dans les bois de tapia et tisse " +
      "un cocon de soie, dans lequel elle devient chrysalide (soherina). Les cocons se ramassent d'avril à juin, puis en septembre et octobre.",
    fait: "Sa soie sert à tisser les lamba et les lambamena, les linceuls dans lesquels on enveloppe les défunts, " +
      "renouvelés lors du famadihana, le retournement des morts. On ne peut pas l'élever en magnanerie comme le ver à soie domestique : on récolte ses cocons dans les bois de tapia." },
  { id: 'mantella', region: 'hautes', type: 'faune', piece: 'mantella', at: [6.5, 3], nom: 'Mantella de Cowan', malgache: null,
    latin: 'Mantella cowanii', statut: 'EN', taille: '22 à 31 mm', regime: 'Petits invertébrés',
    texte: "Noire avec des taches rouge orangé à la base des pattes, elle vit au bord des ruisseaux de montagne, entre " +
      "les rochers mouillés et moussus, de 1 380 à 2 120 m d'altitude, près d'Antoetra, de Betafo et d'Itremo.",
    fait: "On ne la voit qu'à la saison des pluies, à l'aube et au crépuscule. C'est l'une des grenouilles les plus " +
      "menacées de l'île : il en resterait peut-être moins de 500 adultes, victimes du commerce, des feux et de la " +
      "dégradation de leurs ruisseaux." },
  { id: 'brevicaule', region: 'hautes', type: 'flore', piece: 'brevicaule', at: [3, 7], nom: 'Pachypodium brevicaule', malgache: null,
    latin: 'Pachypodium brevicaule', statut: 'VU', taille: 'Tronc jusqu’à 25 cm de haut, 10 à 40 cm de large', regime: '—',
    texte: "Une plante étonnante : son tronc lisse et aplati, bien plus large que haut, ressemble à un caillou posé sur la roche. " +
      "Elle pousse dans les fissures des rochers, du sud d'Antananarivo jusqu'au massif d'Itremo.",
    fait: "Sur ce tronc presque invisible s'ouvrent de grandes fleurs jaune vif. Comme presque tous les Pachypodium, " +
      "elle est inscrite à l'annexe II de la CITES : son commerce international est contrôlé." },
  { id: 'tenrec', region: 'hautes', type: 'faune', piece: 'tenrec', at: [-1.5, 5.5], nuit: true,
    nom: 'Tenrec rayé des hautes terres', malgache: null,
    latin: 'Hemicentetes nigriceps', statut: 'LC', taille: '12 à 16 cm, 70 à 160 g', regime: 'Vers de terre surtout',
    texte: "Noir rayé de blanc, sans queue, le museau pointu, il fouille la nuit les lisières de forêt près des champs " +
      "et des rizières, à la recherche de vers de terre. Ses piquants barbelés se détachent facilement.",
    fait: "Il « parle » en frottant les piquants de son dos : ce crissement, en partie ultrasonore, porte à plus de " +
      "10 m, et la mère s'en sert pour guider ses petits. De mai à octobre, quand la nourriture se fait rare, il tombe plus souvent en torpeur pour économiser son énergie." },
  // ---- Tsingy -------------------------------------------------------------------------------------------------------
  { id: 'tsingy', region: 'tsingy', type: 'paysage', piece: 'tsingyLandmark', at: [0, -5], nom: 'Les Tsingy', malgache: 'Tsingy',
    latin: 'Karst calcaire', statut: 'UNESCO', taille: 'Aiguilles jusqu’à 100 m', regime: '—',
    texte: "Une forêt de pierre : pendant des millions d'années, l'eau infiltrée a dissous le calcaire le long de ses fissures " +
      "et creusé des grottes ; leurs voûtes se sont effondrées, laissant des lames et des canyons profonds. Ponts de singe et échelles permettent de les traverser.",
    fait: "« Tsingy » signifierait « là où l'on ne peut pas marcher pieds nus ». Le parc de Bemaraha est inscrit " +
      "au patrimoine mondial de l'UNESCO depuis 1990." },
  { id: 'decken', region: 'tsingy', type: 'faune', piece: 'sifaka', at: [-5, 3.5], nom: 'Propithèque de Decken', malgache: 'Sifaka',
    latin: 'Propithecus deckenii', statut: 'CR', taille: '42–48 cm + queue de 50–60 cm, 3 à 5 kg', regime: 'Feuilles, fruits, fleurs',
    texte: "Un lémurien d'un blanc presque pur au visage noir. Il vit dans les forêts sèches entre les aiguilles " +
      "et bondit d'une lame de calcaire à l'autre, sur une roche souvent brûlante.",
    fait: "Au sol, les propithèques avancent debout par petits bonds de côté, comme s'ils dansaient. Dans les arbres, " +
      "ils franchissent jusqu'à 10 m d'un seul saut." },
  { id: 'pachypodium', region: 'tsingy', type: 'flore', piece: 'pachypodium', at: [5.5, 4], nom: 'Pachypodium', malgache: null,
    latin: 'Pachypodium lamerei', statut: 'LC', taille: 'Jusqu’à 6 m', regime: '—',
    texte: "Surnommé « palmier de Madagascar » sans en être un : son tronc gonflé, hérissé d'épines groupées par " +
      "trois, porte un bouquet de feuilles et de grandes fleurs blanches parfumées.",
    fait: "Son tronc charnu stocke l'eau, ce qui lui permet de survivre aux longs mois secs accroché aux rochers. " +
      "Comme tous les Pachypodium, il est inscrit à l'annexe II de la CITES : son commerce international est contrôlé." },
  { id: 'brookesia', region: 'tsingy', type: 'faune', piece: 'brookesia', at: [1.5, 7.5], cache: true,
    indice: "Un caillou épineux qui cligne de l'œil. Regardez les blocs de calcaire au pied des aiguilles, devant la scène.",
    nom: 'Caméléon nain armé', malgache: null,
    latin: 'Brookesia perarmata', statut: 'EN', taille: 'Jusqu’à 10–11 cm', regime: 'Petits insectes',
    texte: "Ce petit caméléon brun, à la tête souvent jaunâtre, ne vit que dans les Tsingy de Bemaraha. Il marche lentement dans la litière " +
      "de feuilles au pied des rochers, et ses rangées d'épines sur le dos et les flancs lui font une armure.",
    fait: "Ses épines cachent de petites plaques d'os : pour un oiseau ou un serpent qui avale ses proies entières, " +
      "cette armure rend la bouchée très désagréable." },
  // ---- Baobabs ------------------------------------------------------------------------------------------------------
  { id: 'baobab', region: 'baobabs', type: 'flore', piece: 'baobabHero', at: [3.6, -2], nom: 'Baobab de Grandidier', malgache: 'Renala',
    latin: 'Adansonia grandidieri', statut: 'EN', taille: 'Jusqu’à 30 m, tronc jusqu’à 3 m de diamètre', regime: '—',
    texte: "Le plus majestueux des baobabs : un fût lisse et rougeâtre, droit comme une colonne, coiffé d'une " +
      "couronne plate. Les plus grands baobabs de Grandidier connus, datés au carbone 14, auraient de 1 300 à 1 500 ans.",
    fait: "Sur les 8 espèces de baobabs au monde, 6 ne poussent qu'à Madagascar. « Renala » signifie « mère de la " +
      "forêt » ; le tronc stocke l'eau pour la saison sèche." },
  { id: 'zebu', region: 'baobabs', type: 'faune', piece: 'zebu', at: [-1.2, 5.5], nom: 'Zébu', malgache: 'Omby',
    latin: 'Bos taurus indicus', statut: 'DOM', taille: 'Environ 1,1 à 1,3 m au garrot', regime: 'Herbes',
    texte: "Reconnaissable à sa bosse et à ses cornes en lyre, le zébu tire les charrettes, laboure les rizières " +
      "et accompagne toute la vie rurale malgache.",
    fait: "Arrivé sur l'île il y a environ un millénaire, il est un symbole de richesse et de prestige ; on l'offre " +
      "lors des grandes cérémonies familiales." },
  { id: 'fosa', region: 'baobabs', type: 'faune', piece: 'fossa', at: [7.5, 4.5], nom: 'Fosa', malgache: 'Fosa',
    latin: 'Cryptoprocta ferox', statut: 'VU', taille: '70–80 cm + queue aussi longue', regime: 'Lémuriens, petits animaux',
    texte: "Le plus grand carnivore de l'île, souple comme un puma miniature. Il chasse de jour comme de nuit, au " +
      "sol et dans les arbres, et les lémuriens forment souvent plus de la moitié de ses proies.",
    fait: "Ses chevilles très souples lui permettent de descendre d'un tronc la tête la première, comme un écureuil. Il " +
      "appartient à une famille de carnivores qu'on ne trouve qu'à Madagascar." },
  { id: 'microcebe', region: 'baobabs', type: 'faune', piece: 'microcebe', at: [-6.5, 0.5], nuit: true,
    nom: 'Microcèbe de Mme Berthe', malgache: 'Tsidy',
    latin: 'Microcebus berthae', statut: 'CR', taille: '9–10 cm + queue de 13 cm, environ 30 g', regime: 'Sécrétions d’insectes, insectes, fruits, gomme',
    texte: "Le plus petit primate du monde ne vit que dans les forêts sèches du Menabe, autour de Kirindy. Il dort " +
      "le jour dans un nid de feuilles et de lianes, parfois dans un creux d'arbre, et sort à la nuit tombée pour courir à " +
      "quatre pattes le long des fines branches.",
    fait: "Il pèse à peine 30 g. Ses grands yeux réfléchissent la lumière : c'est souvent ainsi, à la " +
      "lampe frontale, que les guides le repèrent." },
  { id: 'langaha', region: 'baobabs', type: 'faune', piece: 'langaha', at: [10.5, 0], cache: true,
    indice: "Une brindille qui pend bizarrement d'une tige, à droite de la scène, non loin de la fosa.",
    nom: 'Serpent à nez de feuille', malgache: null,
    latin: 'Langaha madagascariensis', statut: 'LC', taille: 'Environ 1 m', regime: 'Lézards, surtout',
    texte: "Fin comme une liane, il reste immobile des heures, pendu à une branche, en attendant qu'un lézard passe. " +
      "Sa couleur brune et son corps rigide le font passer pour une brindille.",
    fait: "Le mâle et la femelle ne se ressemblent pas : le mâle a le museau long et pointu, la femelle un museau " +
      "élargi en forme de feuille. Son venin est faible : sa morsure, rare, n'est pas mortelle mais peut causer une forte " +
      "douleur et un gonflement pendant plusieurs jours." },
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
      "très rare ; des fady locaux interdisent pourtant de la manger ou de la toucher." },
  { id: 'didierea', region: 'sud', type: 'flore', piece: 'didierea', at: [-8, -2.5], nom: 'Arbre-pieuvre', malgache: null,
    latin: 'Didierea madagascariensis', statut: 'LC', taille: 'Jusqu’à 10 m', regime: '—',
    texte: "Ses tiges grises ondulent comme des tentacules couverts d'épines et de petites feuilles alignées. Il " +
      "appartient aux Didiéréoïdées, un groupe de plantes (de la famille des Didiéréacées) qui n'existe qu'à Madagascar.",
    fait: "Pendant la saison sèche, il perd ses feuilles et ne garde que ses épines : une adaptation parfaite à la " +
      "forêt épineuse, l'un des milieux les plus singuliers de la planète. Comme toutes les Didiéréacées, il est inscrit " +
      "à l'annexe II de la CITES." },
  { id: 'aloe', region: 'sud', type: 'flore', piece: 'aloeHero', at: [8.5, 1], nom: 'Aloès du Sud', malgache: 'Vahona',
    latin: 'Aloe divaricata', statut: 'LC', taille: 'Jusqu’à 6 m', regime: '—',
    texte: "Des rosettes de feuilles épaisses et dentées, d'où jaillissent de longues grappes très ramifiées de " +
      "fleurs rouge écarlate, parfois rose pâle.",
    fait: "Madagascar compte environ 130 espèces d'aloès, toutes endémiques de l'île. Leur sève est utilisée en " +
      "médecine traditionnelle, et presque tous les aloès sont inscrits à l'annexe II de la CITES." },
  { id: 'lepilemur', region: 'sud', type: 'faune', piece: 'lepilemur', at: [0.5, -1.5], nuit: true,
    nom: 'Lépilémur à pieds blancs', malgache: null,
    latin: 'Lepilemur leucopus', statut: 'EN', taille: '24–26 cm + queue de 21–26 cm, environ 550 g', regime: 'Feuilles, fleurs',
    texte: "Le jour, il dort roulé en boule dans un creux d'arbre ou un enchevêtrement de lianes. La nuit, il " +
      "bondit de tronc en tronc et broute les feuilles des Didiéréacées, pourtant protégées par de longues épines.",
    fait: "Les feuilles sont pauvres en énergie : pour en vivre, il bouge le moins possible et passe une grande " +
      "partie de la nuit immobile, à surveiller son petit territoire." },
  // ---- Côte et lagon -------------------------------------------------------------------------------------------------
  { id: 'baleine', region: 'lagon', type: 'faune', piece: 'humpback', at: [1, -4.5], nom: 'Baleine à bosse', malgache: 'Trozona',
    latin: 'Megaptera novaeangliae', statut: 'LC', taille: '15 à 16 m (jusqu’à 18 m), 30 à 40 t', regime: 'Krill, petits poissons',
    texte: "Chaque hiver austral, les baleines à bosse quittent l'Antarctique et remontent jusqu'au canal de " +
      "Sainte-Marie pour s'accoupler et mettre bas dans une eau chaude et calme. Elles sautent hors de l'eau et frappent la surface.",
    fait: "Ses nageoires pectorales mesurent jusqu'à 4,6 m environ, près d'un tiers de son corps. Les mâles chantent des chants " +
      "complexes, qui peuvent durer plus de 20 minutes et changent d'une saison à l'autre." },
  { id: 'requin', region: 'lagon', type: 'faune', piece: 'whaleShark', at: [-7, 3], nom: 'Requin-baleine', malgache: 'Marokintana',
    latin: 'Rhincodon typus', statut: 'EN', taille: 'Jusqu’à 12 m et plus', regime: 'Plancton, petits poissons',
    texte: "Le plus grand poisson du monde est pourtant inoffensif : il nage la gueule grande ouverte pour filtrer le " +
      "plancton. De septembre à décembre, on le croise souvent dans les eaux de Nosy Be.",
    fait: "Les taches blanches de ses flancs forment un motif unique, comme une empreinte digitale : les chercheurs les " +
      "photographient pour reconnaître chaque individu d'une année à l'autre." },
  { id: 'fano', region: 'lagon', type: 'faune', piece: 'seaTurtle', at: [7, 6.5], nom: 'Tortue verte', malgache: 'Fano',
    latin: 'Chelonia mydas', statut: 'LC', taille: 'Carapace jusqu’à 1,2 m, jusqu’à 200 kg', regime: 'Herbiers marins, algues',
    texte: "Elle broute les herbiers du lagon comme une vache marine. Adulte, c'est la seule tortue marine " +
      "végétarienne ; c'est sa graisse verdâtre, et non sa carapace, qui lui a donné son nom.",
    fait: "Les femelles reviennent pondre sur la plage où elles sont nées, parfois après plus de 25 ans. La température " +
      "du sable décide du sexe des bébés : plus il fait chaud, plus il naît de femelles." },
  { id: 'honko', region: 'lagon', type: 'flore', piece: 'mangrove', at: [-11, -3.5], nom: 'Palétuvier rouge', malgache: 'Honko',
    latin: 'Rhizophora mucronata', statut: 'LC', taille: '5 à 20 m', regime: '—',
    texte: "Les palétuviers forment la mangrove, une forêt les pieds dans l'eau salée, surtout le long de la côte ouest. " +
      "Leurs racines-échasses arquées les ancrent dans la vase et abritent crabes, coquillages et jeunes poissons.",
    fait: "Ses graines germent sur l'arbre : de longues pousses en forme de crayon tombent et se plantent dans la vase, " +
      "ou flottent jusqu'à une autre rive. La mangrove protège aussi la côte des vagues des cyclones." },
  { id: 'recif', region: 'lagon', type: 'faune', piece: 'coral', at: [3, 2.5], nom: 'Récif corallien', malgache: null,
    latin: 'Scleractinia', statut: 'CITES', taille: 'Polypes de quelques millimètres', regime: 'Plancton, sucres des algues',
    texte: "Un récif est bâti par des milliers de minuscules animaux, les polypes, qui fabriquent un squelette de calcaire. " +
      "Leurs couleurs viennent de micro-algues qui vivent dans leurs tissus et les nourrissent grâce au soleil.",
    fait: "Quand la mer devient trop chaude, les coraux expulsent leurs algues et blanchissent : c'est le blanchissement. " +
      "Le Grand Récif de Toliara, au sud-ouest, est le plus grand ensemble récifal de Madagascar et de l'ouest de l'océan Indien." },
  { id: 'clown', region: 'lagon', type: 'faune', piece: 'clownfish', at: [6.5, 1.2], cache: true,
    indice: "Un éclat orange se cache entre les tentacules d’une anémone, près du récif.",
    nom: 'Poisson-clown', malgache: null,
    latin: 'Amphiprion akallopisos', statut: 'LC', taille: 'Environ 11 cm', regime: 'Plancton, algues',
    texte: "Il ne s'éloigne jamais de son anémone : les tentacules piquants le protègent des prédateurs, et lui la " +
      "nettoie et la défend. Une fine couche de mucus l'empêche d'être piqué.",
    fait: "Tous les poissons-clowns naissent mâles. Dans chaque anémone, le plus grand devient une femelle ; si elle " +
      "disparaît, le plus gros des mâles change de sexe pour la remplacer." },
  { id: 'crabe', region: 'lagon', type: 'faune', piece: 'ghostCrab', at: [-4.5, 9], nuit: true,
    nom: 'Crabe fantôme', malgache: null,
    latin: 'Ocypode ceratophthalmus', statut: 'LC', taille: 'Carapace de 3 à 4 cm', regime: 'Petits animaux, débris de l’estran',
    texte: "Couleur de sable, il passe la journée au fond d'un terrier. La nuit, il sort sur la plage et " +
      "court entre les vagues à la recherche de nourriture.",
    fait: "Ses yeux sont prolongés de petites cornes. Il court très vite, jusqu'à environ 2 m par " +
      "seconde, et produit des sons en frottant sa grosse pince pour défendre son terrier." },
];

// les quiz de fin de région : trois questions tirées des fiches (ok = index de la bonne réponse)
export const QUIZ = {
  est: [
    { q: 'Comment les familles d’indris marquent-elles leur territoire chaque matin ?', choix: ['En chantant en chœur', 'En frappant les troncs', 'En laissant des odeurs'], ok: 0 },
    { q: 'L’arbre du voyageur est un proche parent…', choix: ['du palmier', 'du bananier', 'du baobab'], ok: 1 },
    { q: 'Avec quoi l’aye-aye cherche-t-il les larves sous l’écorce ?', choix: ['Sa longue langue', 'Un doigt très long et fin', 'Ses dents seules'], ok: 1 },
  ],
  hautes: [
    { q: 'Que veut dire « mihinam-bary » en malgache ?', choix: ['Manger du riz, c’est-à-dire prendre un repas', 'Planter le riz', 'Aller à la rizière'], ok: 0 },
    { q: 'À quoi sert la soie du landibe, le ver à soie sauvage ?', choix: ['À faire des filets de pêche', 'À tisser les lambamena, les linceuls des défunts', 'À fabriquer du papier'], ok: 1 },
    { q: 'Comment le tenrec rayé guide-t-il ses petits ?', choix: ['En sifflant', 'En tapant le sol', 'En frottant les piquants de son dos'], ok: 2 },
  ],
  tsingy: [
    { q: 'Que veut dire « tsingy » ?', choix: ['Là où l’on ne peut pas marcher pieds nus', 'La pierre qui chante', 'La forêt grise'], ok: 0 },
    { q: 'Comment le propithèque se déplace-t-il au sol ?', choix: ['À quatre pattes', 'Par petits bonds de côté, debout', 'Il ne descend jamais'], ok: 1 },
    { q: 'Que cachent les épines du caméléon nain armé ?', choix: ['De l’os', 'Du venin', 'De l’eau'], ok: 0 },
  ],
  baobabs: [
    { q: 'Combien d’espèces de baobabs ne poussent naturellement qu’à Madagascar (sur 8 dans le monde) ?', choix: ['2', '6', '8'], ok: 1 },
    { q: 'Que signifie « Renala », le nom malgache du baobab ?', choix: ['Mère de la forêt', 'Arbre à l’envers', 'Grand-père'], ok: 0 },
    { q: 'Pourquoi la fosa peut-elle descendre d’un tronc la tête la première ?', choix: ['Ses griffes sont collantes', 'Ses chevilles sont très souples', 'Elle se laisse glisser'], ok: 1 },
  ],
  sud: [
    { q: 'Jusqu’à quel âge la tortue radiée peut-elle vivre ?', choix: ['Environ 30 ans', 'Plus de 100 ans', 'Environ 10 ans'], ok: 1 },
    { q: 'L’arbre-pieuvre appartient à un groupe de plantes…', choix: ['qui n’existe qu’à Madagascar', 'venue d’Amérique', 'des cactus'], ok: 0 },
    { q: 'Comment les mâles makis cattas s’affrontent-ils ?', choix: ['En « combats d’odeurs » avec leur queue', 'En chantant', 'En se poursuivant dans l’eau'], ok: 0 },
  ],
  lagon: [
    { q: 'Pourquoi les baleines à bosse viennent-elles à Sainte-Marie ?', choix: ['Pour mettre bas et s’accoupler', 'Pour chasser le krill', 'Pour fuir les orques'], ok: 0 },
    { q: 'Qu’est-ce qui décide du sexe des bébés tortues vertes ?', choix: ['La lune', 'La température du sable', 'La taille de l’œuf'], ok: 1 },
    { q: 'Que se passe-t-il quand la mer devient trop chaude pour les coraux ?', choix: ['Ils grandissent plus vite', 'Ils blanchissent', 'Ils changent de place'], ok: 1 },
  ],
};

// les sources de chaque fiche : pages lues pour vérifier les faits (statut, taille, régime, texte, anecdote)
export const SOURCES = {
  indri: [
    ['Liste rouge UICN (2020)', 'https://www.iucnredlist.org/species/10826/115565566'],
    ['Animal Diversity Web', 'https://animaldiversity.org/accounts/Indri_indri/'],
    ['Primate Info Net, université du Wisconsin', 'https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-indri/'],
    ['De Gregorio et al., Current Zoology', 'https://academic.oup.com/cz/article/69/1/41/6528847'],
  ],
  parson: [
    ['Animal Diversity Web', 'https://animaldiversity.org/accounts/Calumma_parsonii/'],
    ['Guinness World Records', 'https://guinnessworldrecords.com/world-records/90451-largest-chameleon'],
    ['National Geographic', 'https://www.nationalgeographic.com/animals/reptiles/facts/chameleon'],
    ['Mongabay (bilan UICN 2014)', 'https://news.mongabay.com/2014/11/chameleon-crisis-extinction-threatens-36-of-worlds-chameleons/'],
  ],
  ravinala: [
    ['Liste rouge UICN (2021)', 'https://www.iucnredlist.org/species/137831330/137904098'],
    ['Haevermans et al., Scientific Reports (2021)', 'https://link.springer.com/10.1038/s41598-021-01161-1'],
    ['National Tropical Botanical Garden', 'https://ntbg.org/database/plants/detail/ravenala-madagascariensis'],
    ['Université de Floride (IFAS)', 'https://ask.ifas.ufl.edu/publication/st565'],
  ],
  orchidee: [
    ['Natural History Museum, Londres (2021)', 'https://www.nhm.ac.uk/discover/news/2021/september/moth-predicted-to-exist-by-darwin-and-wallace-becomes-a-new-species.html'],
    ['Smithsonian Gardens', 'https://si.edu/object/angraecum-sesquipedale:ofeo-sg_2018-0370A'],
    ['Jardin botanique de l’université de Cambridge', 'https://www.botanic.cam.ac.uk/the-garden/plant-list/angraecum-sesquipedale'],
    ['Kew, liste CITES des orchidées (2022)', 'https://www.kew.org/sites/default/files/2022-05/CITES%20Appendix%20II%20Orchid%20Checklist%202022_EN.pdf'],
  ],
  fougere: [
    ['Janssen et Rakotondrainibe, Adansonia (2008)', 'https://zenodo.org/records/5190422/files/source.pdf'],
    ['Species+ (CITES)', 'https://speciesplus.net/api/v1/taxon_concepts/53778'],
    ['Loiseau et al., Annals of Botany (2019)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6948215'],
  ],
  ayeaye: [
    ['Liste rouge UICN (2020)', 'https://www.iucnredlist.org/species/6302/115560793'],
    ['Duke Lemur Center', 'https://lemur.duke.edu/discover/meet-the-lemurs/aye-aye'],
    ['Zoo de San Diego, fiche aye-aye', 'https://ielc.libguides.com/sdzg/factsheets/ayeaye/characteristics'],
  ],
  uroplatus: [
    ['Smithsonian’s National Zoo', 'https://nationalzoo.si.edu/animals/phantastic-leaf-tailed-gecko'],
    ['The Reptile Database', 'https://reptile-database.reptarium.cz/Uroplatus/phantasticus'],
    ['BBC Wildlife (Discover Wildlife)', 'https://www.discoverwildlife.com/animal-facts/reptiles/satanic-leaf-tailed-gecko'],
  ],
  rizieres: [
    ['FMI, « Rice Production in Madagascar » (2025)', 'https://meetings.imf.org/-/media/Files/Publications/Selected-Issues-Papers/2025/English/SIPEA2025028.ashx'],
    ['Laventure et al., Cahiers Santé (1996)', 'https://core.ac.uk/download/39852448.pdf'],
    ['Rice, revue scientifique (2021)', 'https://link.springer.com/10.1186/s12284-021-00479-8'],
    ['Touzard, CIRAD (2003)', 'https://open-library.cirad.fr/files/4/1113__TOUZARD_2003.pdf'],
  ],
  tapia: [
    ['Liste rouge UICN (2019)', 'https://www.iucnredlist.org/species/128420724/128421310'],
    ['Malaisse et al., Les vers à soie malgaches (Univ. de Liège)', 'https://orbi.uliege.be/bitstream/2268/153902/1/chap10.pdf'],
  ],
  landibe: [
    ['Razafimanantsoa et al., BASE (2012)', 'https://popups.uliege.be/1780-4507/index.php?id=10044'],
    ['La filière de la soie sauvage, Univ. de Liège', 'https://orbi.uliege.be/bitstream/2268/154174/1/chap20.pdf'],
    ['La soie de landibe, Univ. de Liège', 'https://orbi.uliege.be/bitstream/2268/154173/1/chap19.pdf'],
  ],
  mantella: [
    ['Edmonds et al., PeerJ (2024)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11412227/'],
    ['Plan d’action Mantella cowanii 2021-2025 (UICN SSC)', 'https://www.iucn-amphibians.org/wp-content/uploads/sites/4/2021/09/2021_Mantella_cowanii_Final-English.pdf'],
  ],
  brevicaule: [
    ['Liste rouge UICN (2015)', 'https://www.iucnredlist.org/species/69222187/69228608'],
    ['CITES, examen périodique (Madagascar, 2015)', 'https://cites.org/sites/default/files/fra/com/pc/22/F-PC22-20-03-02%20Rev1.pdf'],
    ['CITES, liste des Pachypodium (Kew, 2024)', 'https://cites.org/sites/default/files/documents/F-PC27-41-07.pdf'],
  ],
  tenrec: [
    ['Animal Diversity Web', 'https://animaldiversity.org/accounts/Hemicentetes_nigriceps/'],
    ['Stephenson et al., Oryx (2019)', 'https://www.cambridge.org/core/product/4A715369BFEFA954A1948FB3D589E27D/core-reader'],
  ],
  tsingy: [
    ['UNESCO, Centre du patrimoine mondial', 'https://whc.unesco.org/en/list/494/'],
    ['Madagascar National Parks', 'https://parcs-madagascar.com/en/parc/tsingy-de-bemaraha-2/'],
    ['National Geographic (2009)', 'https://www.nationalgeographic.com/magazine/article/stone-forest'],
    ['UICN, World Heritage Outlook', 'https://worldheritageoutlook.iucn.org/node/1041'],
  ],
  decken: [
    ['Duke Lemur Center, évaluations UICN 2020', 'https://lemur.duke.edu/new-iucn-assessments'],
    ['Handbook of the Mammals of the World, vol. 3 (2013), via Plazi', 'https://treatment.plazi.org/GgServer/xml/5D3287905C44FFFAAB2BF9498650FC32'],
    ['New England Primate Conservancy', 'https://neprimateconservancy.org/?p=19166'],
    ['Duke Lemur Center, fiche propithèque', 'https://lemur.duke.edu/?p=727'],
  ],
  pachypodium: [
    ['Kew, Plants of the World Online', 'https://powo.science.kew.org/taxon/80705-1'],
    ['Liste rouge UICN (2020)', 'https://www.iucnredlist.org/species/69222038/69226017'],
    ['CITES, liste de référence Pachypodium (2024)', 'https://cites.org/sites/default/files/documents/E-PC27-41-07.pdf'],
    ['Oxford Botanic Garden & Herbaria', 'https://herbaria.plants.ox.ac.uk/bol/plants400/Profiles/OP/Pachypodium'],
  ],
  brookesia: [
    ['Liste rouge UICN (2011, publiée 2020)', 'https://www.iucnredlist.org/species/3083/176092775'],
    ['The Reptile Database', 'https://reptile-database.reptarium.cz/Brookesia/perarmata'],
    ['CITES, proposition CoP12 Prop. 56 (2002)', 'https://cites.org/sites/default/files//eng/cop/12/prop/E12-P56.pdf'],
    ['Musée Koenig (ZFMK), Bonn', 'https://www.zfmk.de/en/node/15895'],
  ],
  baobab: [
    ['PROTA (Pl@ntUse) – Adansonia grandidieri', 'https://uses.plantnet-project.org/en/Adansonia_grandidieri_(PROTA)'],
    ['Wan et al., Nature 2024 – L’essor des baobabs à Madagascar', 'https://www.nature.com/articles/s41586-024-07447-4.pdf'],
    ['Kitony et al., Nature Communications 2024 – génome du baobab', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11470940'],
    ['Patrut et al. 2015 – Datation des grands baobabs de Grandidier (CIRAD)', 'https://agritrop.cirad.fr/577391'],
  ],
  zebu: [
    ['Lauvergne & Souvenir Zafindrajaona 1992 – Biométrie du zébu malgache', 'https://revues.cirad.fr/index.php/REMVT/article/download/8944/8938/8945'],
    ['Rijke-Epstein 2023 – Making Malagasy Zebu (Cambridge)', 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0EED00ECFD5BABCF620F9855FE454B6/S0010417523000208a.pdf/making_malagasy_zebu_the_biopolitics_of_cattle_commodification_in_socialist_madagascar_19601978.pdf'],
    ['Magnier et al. 2022 – Histoire génétique des bovins de Madagascar (G3)', 'https://doaj.org/article/b7dbfd2d3f834205b3223f73c41a6a3f'],
    ['Starkey & Rasamoela – Moyens de transport intermédiaires à Madagascar (PIARC)', 'https://www.piarc.org/ressources/documents/458,5.3-TC3-20-2002-Starkey.pdf'],
  ],
  fosa: [
    ['Liste rouge UICN – Cryptoprocta ferox (2015)', 'https://www.iucnredlist.org/species/5760/45197189'],
    ['San Diego Zoo Wildlife Alliance – fiche Fossa', 'https://ielc.libguides.com/sdzg/factsheets/fossa/summary'],
    ['San Diego Zoo – Fossa', 'https://animals.sandiegozoo.org/node/177'],
    ['Animal Diversity Web – Eupleridae', 'https://animaldiversity.org/accounts/Eupleridae/'],
  ],
  microcebe: [
    ['Liste rouge UICN – Microcebus berthae (2022)', 'https://www.iucnredlist.org/species/41573/215090010'],
    ['Dammhahn & Kappeler 2008, Oecologia (PMC)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2515545'],
    ['Animal Diversity Web – Microcebus berthae', 'https://animaldiversity.org/accounts/Microcebus_berthae/'],
    ['Primate Info Net – Microcèbes', 'https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-mouse-lemur/'],
  ],
  langaha: [
    ['Liste rouge UICN – Langaha madagascariensis (2011)', 'https://www.iucnredlist.org/species/172813/6922957'],
    ['Tingle 2012 – Écologie comportementale (Herp. Cons. Biol.)', 'https://herpconbio.org/Volume_7/Issue_3/Tingle_2012.pdf'],
    ['CITES CoP13 – Proposition d’inscription du genre Langaha', 'https://cites.org/sites/default/files/eng/cop/13/prop/E13-P28.pdf'],
    ['D’Cruze 2008 – Envenimation par Langaha (DOAJ)', 'https://doaj.org/article/fbc9029505444bc89d26c36e924e6f7f'],
  ],
  catta: [
    ['Liste rouge UICN – Lemur catta (2020)', 'https://www.iucnredlist.org/species/11496/115565760'],
    ['Duke Lemur Center – Maki catta', 'https://lemur.duke.edu/?p=802'],
    ['Animal Diversity Web – Lemur catta', 'https://animaldiversity.org/accounts/Lemur_catta/'],
    ['Primate Info Net (Univ. Wisconsin) – fiche maki catta', 'https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-ring-tailed-lemur/'],
  ],
  tortue: [
    ['Évaluation Liste rouge UICN – Astrochelys radiata (Chelonian Research Monographs)', 'https://chelonian.org/wp-content/uploads/file/CRM%206/07-RLA-Astrochelys_radiata.pdf'],
    ['Animal Diversity Web – Astrochelys radiata', 'https://animaldiversity.org/accounts/Astrochelys_radiata/'],
    ['AMNH (Ology) – Tortue radiée', 'https://amnh.org/explore/ology/ology-cards/129-radiated-tortoise'],
    ['Guinness World Records – tortues les plus âgées', 'https://www.guinnessworldrecords.com/news/2022/1/190-year-old-jonathan-becomes-worlds-oldest-tortoise-ever-688683'],
  ],
  didierea: [
    ['Liste rouge UICN – Didierea madagascariensis (2019)', 'https://www.iucnredlist.org/species/128095524/128098574'],
    ['Kew, Plants of the World Online – Didierea madagascariensis', 'https://powo.science.kew.org/taxon/69521-1'],
    ['Guide CITES d’identification des plantes succulentes', 'https://cites.org/sites/default/files/vc-files/files/Succulent-Plants_ID_guide_swedish_epa.pdf'],
    ['Kew, Plants of the World Online – genre Portulacaria (Didiereaceae)', 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:32713-1'],
  ],
  aloe: [
    ['Liste rouge UICN – Aloe divaricata (2020)', 'https://www.iucnredlist.org/species/110039563/110040111'],
    ['PROTA (Pl@ntUse) – Aloe vaombe et autres aloès malgaches', 'https://uses.plantnet-project.org/en/Aloe_vaombe_(PROTA)'],
    ['Kew, Plants of the World Online – Aloe divaricata', 'https://powo.science.kew.org/taxon/529407-1'],
    ['Rakotoarisoa et al. 2014 – statut de conservation des aloès de Madagascar', 'https://repository.up.ac.za/items/34751562-42af-4796-8d0b-a82a12e2544a/full'],
  ],
  lepilemur: [
    ['Liste rouge UICN – Lepilemur leucopus (2020)', 'https://www.iucnredlist.org/species/11618/115566334'],
    ['Animal Diversity Web – Lepilemur leucopus', 'https://animaldiversity.org/accounts/Lepilemur_leucopus/'],
    ['New England Primate Conservancy – Lépilémur à pieds blancs', 'https://neprimateconservancy.org/?p=37337'],
  ],
  baleine: [
    ['NOAA Fisheries – Baleine à bosse', 'https://www.fisheries.noaa.gov/species/humpback-whale'],
    ['UICN, groupe cétacés – évaluations 2018', 'https://iucn-csg.org/35-updated-cetacean-red-list-assessments-published-in-nov-2018/'],
    ['Saisho 2016 – Baleines à Sainte-Marie (Univ. La Réunion)', 'https://hal.univ-reunion.fr/hal-02047513/document'],
    ['Voices in the Sea (UC San Diego) – chant', 'https://voicesinthesea.ucsd.edu/species/additionalContent/humpbackAC1.html'],
  ],
  requin: [
    ['FishBase – Rhincodon typus', 'https://www.fishbase.se/summary/Rhincodon-typus'],
    ['Marine Megafauna Foundation – Requins-baleines de Madagascar', 'https://marinemegafauna.org/whale-sharks/madagascar-research-project'],
    ['Diamant et al. 2018, Endangered Species Research', 'https://int-res.com/abstracts/esr/v36/p49-58'],
    ['Mongabay 2018 – Nosy Be', 'https://news.mongabay.com/2018/08/madagascar-where-young-whale-sharks-party/'],
  ],
  fano: [
    ['NOAA Fisheries – Tortue verte', 'https://www.fisheries.noaa.gov/species/green-turtle'],
    ['Animal Diversity Web – Chelonia mydas', 'https://animaldiversity.org/accounts/Chelonia_mydas/'],
    ['UICN – mise à jour de la Liste rouge, oct. 2025', 'https://iucn.org/press-release/202510/arctic-seals-threatened-climate-change-birds-decline-globally-iucn-red-list'],
  ],
  honko: [
    ['FAO – Mangroves de Madagascar', 'https://www.fao.org/4/j1533e/J1533E24.htm'],
    ['Polidoro et al. 2010, PLoS ONE (Liste rouge des mangroves)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2851656'],
    ['ICRAF – fiche Rhizophora mucronata', 'https://apps.worldagroforestry.org/treedb2/speciesprofile.php?Spid=18093'],
    ['Malagasyword – noms malgaches de Rhizophora', 'https://enw.malagasyword.org/bins/teny2/Rhizophora'],
  ],
  recif: [
    ['NOAA CoRIS – Qu’est-ce qu’un corail ?', 'https://coris.noaa.gov/about/what_are'],
    ['NOAA Ocean Service – blanchissement', 'https://oceanservice.noaa.gov/education/tutorial_corals/coral08_climatechange.html'],
    ['DOC Nouvelle-Zélande – coraux à la CITES', 'https://www.doc.govt.nz/globalassets/documents/about-doc/role/international/cites-corals.pdf'],
    ['Botosoamananto et al. 2021, Diversity (Toliara)', 'https://mdpi.com/1424-2818/13/10/486'],
  ],
  clown: [
    ['FishBase – Amphiprion akallopisos', 'https://fishbase.se/summary/8017'],
    ['Animal Diversity Web – Amphiprion percula', 'https://animaldiversity.org/accounts/Amphiprion_percula'],
  ],
  crabe: [
    ['Fourmanoir 1954 – Crabes de la côte ouest de Madagascar', 'https://decapoda.nhm.org/pdfs/32145/32145.pdf'],
    ['SeaLifeBase – Ocypode ceratophthalmus', 'https://sealifebase.se/summary/Ocypode-ceratophthalmus.html'],
    ['Burrows & Hoyle 1973, J. Exp. Biol. (course)', 'https://scilit.com/publications/5ef70cbabacdb17de8c4438df9a201fd'],
    ['DOSITS – sons des crabes fantômes', 'https://dosits.org/b1ov'],
  ],
};

// ---- version anglaise : les textes de data.en.js remplacent les textes français, le reste ne change pas ---------------
if (LANG === 'en') {
  const E = await import('./data.en.js');
  Object.assign(ISLAND, E.ISLAND_EN);
  for (const r of REGIONS) Object.assign(r, E.REGIONS_EN[r.id]);
  for (const k in STATUTS) STATUTS[k].label = E.STATUTS_EN[k] ?? STATUTS[k].label;
  for (const s of SPECIES) Object.assign(s, E.SPECIES_EN[s.id]);
  for (const id in QUIZ) QUIZ[id].forEach((q, i) => { q.q = E.QUIZ_EN[id][i].q; q.choix = E.QUIZ_EN[id][i].choix; });
  for (const id in SOURCES) SOURCES[id] = SOURCES[id].map(([t, u]) => [E.sourceTitleEN(t), u]);
}
