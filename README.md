# Madagascar en pop-up

Un livre animé en papier découpé, en 3D dans le navigateur, pour découvrir la faune et la flore de Madagascar :
forêt humide de l'Est, Hautes Terres centrales, Tsingy de Bemaraha, Allée des Baobabs, forêt épineuse du Sud, et
côte et lagon.

- 34 espèces avec leur fiche (noms français, malgache et latin, statut de conservation, anecdote), dont 5 animaux
  nocturnes (visibles en mode Nuit) et 5 espèces camouflées à trouver dans le décor.
- 13 missions avec badges, et un quiz de trois questions par région (débloqué quand la région est complète) qui
  donne un tampon dans le carnet. La progression est gardée dans le navigateur (localStorage).
- Carnet de découvertes, ambiances jour / couchant / nuit, sons d'ambiance et chant de l'indri générés par le code.
- Visite guidée automatique, liens vers de vraies photos (iNaturalist, Wikimedia Commons).

## Lancer en local

Les modules ES demandent un serveur web (pas d'ouverture directe du fichier) :

```sh
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Paramètres d'URL utiles : `?open` (livre ouvert), `?region=est|hautes|tsingy|baobabs|sud|lagon`, `?species=indri`, `?night`,
`?lang=fr|en` (langue).

## Langues

Le livre existe en français et en anglais. Sans choix enregistré, il s'ouvre en français pour un navigateur réglé en
français ou en malgache, et en anglais pour toute autre langue. On change de langue sur la couverture ou avec le
bouton FR / EN en haut de l'écran.

- `i18n.js` : choix de la langue, textes fixes de la page (attributs `data-en`, `data-en-title`, `data-en-aria`,
  `data-en-alt` dans `index.html`).
- `app.js` : les textes de l'interface passent par `L('français', 'english')`.
- `data.en.js` : la version anglaise des régions, fiches, quiz et titres des sources. Toute modification d'une fiche
  française est à reporter ici.

## Fichiers

- `index.html` : interface en papier (CSS) et carte d'import.
- `app.js` : interface, fiches, carnet, visite guidée, sélection des pièces.
- `scene.js` : le monde 3D (sol imprimé, régions, pièces, vie, caméra).
- `pieces.js` : les pièces de papier dessinées (animaux, plantes, décor).
- `data.js` : contenu éditorial (régions, espèces).
- `sound.js` : ambiances sonores procédurales (pluie, vent, ressac, chants de l'indri et de la baleine…).
- `analytics.js` : mesure d'audience (Vercel Web Analytics et PostHog, seulement sur le site déployé).
- `ROADMAP.md` : les prochaines évolutions prévues.
- `harness.js`, `lib/` : moteur papercraft (licence dans `lib/LICENSE-papercraft`).
- `vendor/` : three.js (licence MIT dans `vendor/LICENSE-three`).

## Mesure d'audience

Sur le site déployé uniquement, `analytics.js` charge Vercel Web Analytics (pages vues, sans cookie) et PostHog
(stockage en mémoire, sans cookie, sans enregistrement de session). Événements envoyés : `livre_ouvert`,
`region_vue`, `fiche_ouverte`, `espece_decouverte`, `carnet_ouvert`, `ambiance`, `visite_demarree`,
`visite_terminee`, `visite_arretee`, `quiz_demarre`, `quiz_termine`, `mission_reussie`. Tous portent la propriété
`site = madagascar-papercraft`.
