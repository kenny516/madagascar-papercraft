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

## Images à fournir

Même style que les planches déjà livrées : papier découpé, fond transparent, environ 600 px de large.

| Fichier attendu | Sujet | Utilisé dans |
| --- | --- | --- |
| `assets/baleine.webp` | Baleine à bosse en plein saut | fiche, carnet |
| `assets/requin.webp` | Requin-baleine, dos à pois blancs | fiche, carnet |
| `assets/tortue-verte.webp` | Tortue verte qui nage | fiche, carnet |
| `assets/paletuvier.webp` | Palétuvier sur racines-échasses | fiche, carnet |
| `assets/recif.webp` | Récif : corail branchu, corail cerveau, gorgone | fiche, carnet |
| `assets/poisson-clown.webp` | Poisson-clown dans son anémone | fiche, carnet |
| `assets/crabe-fantome.webp` | Crabe fantôme aux yeux en cornes | fiche, carnet |
| `assets/lagon.webp` | Petite icône : vague ou queue de baleine | onglet « Côte et lagon » |
| `assets/badges/<id>.webp` | 12 badges ronds (liste ci-dessous) | page Missions |
| `assets/tampons/<region>.webp` | 5 tampons encrés, un par région (facultatif) | quiz, carnet |

Badges (`<id>` : idée de dessin) :

- `premiers-pas` : empreintes de pas sur le sable
- `lemuriens` : tête d'indri
- `nuit` : yeux d'aye-aye dans la nuit
- `caches` : loupe sur une feuille-gecko
- `botaniste` : fleur d'orchidée comète
- `gardien` : tortue radiée dans un écrin
- `lagon` : queue de baleine
- `explorateur` : boussole
- `bon-eleve` : crayon et coche
- `savant` : chapeau d'explorateur
- `guide` : drapeau de visite
- `carnet-complet` : carnet ouvert étoilé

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

### 2. Les Hautes Terres et l'Isalo (6e région)
- **Contenu** : rizières en terrasses, massif gréseux de l'Isalo, piscine naturelle et palmier bismarckia.
  Espèces : grenouille mantella dorée, propithèque de Verreaux, maki catta des rochers et pachypodium de l'Isalo.
- **Étapes** :
  1. Sol en terrasses vertes et canyons ocre.
  2. Pièces de papier et fiches.
  3. Quiz, onglet et point sur la mini-carte.
- **Images** : 5 illustrations et une icône d'onglet.
- **Dépend de** : la place sur la page. La région se place au centre de l'île, entre l'Est et le Sud.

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

### 5. Version bilingue FR / EN (puis malgache)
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

1. Version bilingue (5).
2. Application hors ligne (7).

Ensuite, du contenu :

3. Les oiseaux (1).
4. Les Hautes Terres et l'Isalo (2).
5. L'île menacée (3).

Enfin, les finitions :

6. Partager une découverte (6).
7. Fiches imprimables (8).
8. Vrais cris d'animaux (4).
