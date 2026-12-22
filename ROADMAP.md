# Feuille de route

Ce qui est fait, ce qui manque encore et ce qui est prévu ensuite. Pour chaque évolution, on trouve les étapes, les
images ou sons à fournir et les points qui en dépendent.

## Fait (décembre 2026)

- **5e région « Côte et lagon »** (Sainte-Marie, Nosy Be).
  - Mer, plage et décor : cocotiers, pirogues, vagues, coraux.
  - 7 espèces en papier : baleine à bosse, requin-baleine, tortue verte, palétuvier, récif corallien,
    poisson-clown (caché) et crabe fantôme (nocturne).
  - Ressac, mouettes et chant de baleine.
- **Missions et badges** : 12 missions, gardées dans le navigateur, avec un message à chaque réussite. Elles sont
  dans la page « Missions » du carnet.
- **Quiz de fin de région** : 3 questions par région. Le quiz se débloque quand la région est complète, et un sans
  faute donne un tampon dans le carnet.
- **Mesure d'audience** : Vercel Web Analytics et PostHog, sans cookie.

## Images

Reçues et intégrées (décembre 2026) : les 7 illustrations d'espèces de la côte (baleine, requin-baleine,
tortue verte, palétuvier, récif, poisson-clown, crabe fantôme), l'icône d'onglet `lagon` et les 12 badges de mission.

Encore à fournir, facultatif : `assets/tampons/<region>.webp`, 5 tampons encrés, un par région (quiz, carnet).
Même style : papier découpé, fond transparent, environ 600 px de large.

Quand une image arrive, il suffit de l'ajouter à `ILLU` (espèces) ou à `BADGE_ART` (badges) dans `app.js`.

## Prochaines évolutions

### 1. Les oiseaux de Madagascar
- **Contenu** : 5 à 6 espèces. Vanga casqué, coua bleu, rollier terrestre, foudi rouge, ibis huppé et souïmanga.
  Elles se répartissent dans les régions existantes.
- **Étapes** :
  1. Fiches dans `data.js`.
  2. Pièces de papier dans `pieces.js`, dont des oiseaux perchés avec un léger balancement.
  3. Chants procéduraux dans `sound.js`.
  4. Mission « Ornithologue ».
- **Images** : une illustration par oiseau et un badge.
- **Dépend de** : rien. Peut démarrer tout de suite.

### 2. Les Hautes Terres (6e région) : fait
- **Fait** : la région « Hautes Terres centrales » (Antsirabe, Ambositra, Itremo) avec rizières en terrasses, maison
  en brique, tapia, landibe (ver à soie sauvage, caché), mantella de Cowan, Pachypodium brevicaule et tenrec rayé
  (de nuit), quiz, onglet, point sur la mini-carte et mission « Au pays du riz ».
- **Choix** : la mantella de Cowan remplace la mantella dorée, qui vit dans l'Est (Moramanga) et pas sur les
  Hautes Terres. L'Isalo (grès, bismarckia, propithèque de Verreaux) reste une idée pour plus tard.
- **Fait (décembre 2026)** : les 6 illustrations en papier découpé des fiches (rizières, tapia, landibe, mantella,
  Pachypodium brevicaule, tenrec).
- **Reste à faire** : une icône d'onglet dessinée à la main (l'icône actuelle est tirée de la pièce des rizières).

### 3. Page « L'île menacée »
- **Contenu** : une carte de la couverture forestière avec un curseur de 1950 à aujourd'hui. On y voit aussi les
  aires protégées et des gestes concrets (reboisement, écotourisme, ne pas acheter d'espèces protégées).
- **Étapes** :
  1. Choisir des données ouvertes et citées (Global Forest Watch, Vieilledent et al. 2018).
  2. Simplifier les contours en 3 ou 4 dates.
  3. Écrire la page en papier découpé.
- **Images** : aucune, les cartes sont dessinées par le code. Une illustration d'en-tête est facultative.
- **Dépend de** : le choix et la licence des données.

### 4. Vrais cris d'animaux
- **Contenu** : enregistrements sous licence libre (indri, baleine, aye-aye, oiseaux), joués à l'ouverture de la
  fiche.
- **Étapes** :
  1. Choisir les sons sur xeno-canto ou Wikimedia Commons, en CC BY ou CC0.
  2. Les découper et les normaliser en Opus.
  3. Ajouter une page de crédits.
- **À fournir** : l'accord sur les licences retenues, ou les fichiers audio eux-mêmes.
- **Dépend de** : l'environnement de travail actuel ne peut pas télécharger ces sons. Il faut soit les fournir,
  soit autoriser ces sites.

### 5. Version bilingue FR / EN (puis malgache) : anglais fait
- **Fait** : version anglaise complète (interface, 34 fiches, quiz, missions, titres des sources), choix de la langue
  sur la couverture et en haut de l'écran, détection de la langue du navigateur. Voir « Langues » dans le README.
- **Reste** : le malgache, avec une relecture par un locuteur natif.
- **Étapes** :
  1. Sortir tous les textes de `data.js` et de l'interface dans des fichiers de langue.
  2. Ajouter un sélecteur de langue sur la couverture.
  3. Traduire. Pour le malgache, il faut une relecture par un locuteur natif.
- **Images** : aucune.
- **Dépend de** : faire ce travail avant d'ajouter beaucoup de contenu, sinon il y a plus de textes à reprendre.

### 6. Partager une découverte
- **Contenu** : un bouton « Partager » sur la fiche. Il crée une carte image (illustration, nom, statut, anecdote)
  avec le partage natif du téléphone, ou un téléchargement.
- **Étapes** :
  1. Dessiner la carte en `canvas`.
  2. Brancher `navigator.share` avec un fichier, et prévoir le téléchargement quand il n'est pas disponible.
  3. Compter les partages dans PostHog.
- **Images** : un cadre décoratif est facultatif.
- **Dépend de** : les illustrations d'espèces, pour que chaque carte soit belle.

### 7. Application hors ligne (PWA)
- **Contenu** : un manifeste, des icônes, et un service worker qui met en cache le moteur et les images, pour
  l'installer sur un téléphone et l'utiliser sans réseau (par exemple en excursion).
- **Images** : des icônes de 192 et 512 px, que l'on peut tirer du favicon actuel.
- **Dépend de** : faire attention au cache. Chaque nouvelle version doit remplacer l'ancienne.

### 8. Fiches imprimables et carnet à colorier
- **Contenu** : une feuille de style pour l'impression, avec une fiche par page, et des contours à colorier tirés
  des pièces de papier.
- **Étapes** :
  1. Feuille CSS pour l'impression.
  2. Export des contours en SVG.
  3. Page « Imprimer mon carnet ».
- **Images** : aucune.
- **Dépend de** : rien.

## Ordre conseillé

Avant les gros ajouts de texte :

1. ~~Version bilingue (5).~~ Anglais fait, malgache plus tard.
2. Application hors ligne (7).

Ensuite, du contenu :

3. Les oiseaux (1).
4. ~~Les Hautes Terres (2).~~ Fait.
5. L'île menacée (3).

Enfin, les finitions :

6. Partager une découverte (6).
7. Fiches imprimables (8).
8. Vrais cris d'animaux (4).
