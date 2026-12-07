# Madagascar en pop-up

Un livre animé en papier découpé, en 3D dans le navigateur, pour découvrir la faune et la flore de Madagascar :
forêt humide de l'Est, Tsingy de Bemaraha, Allée des Baobabs et forêt épineuse du Sud.

- 21 espèces avec leur fiche (noms français, malgache et latin, statut de conservation, anecdote), dont 3 animaux
  nocturnes (visibles en mode Nuit) et 3 espèces camouflées à trouver dans le décor.
- Carnet de découvertes, ambiances jour / couchant / nuit, sons d'ambiance et chant de l'indri générés par le code.
- Visite guidée automatique, liens vers de vraies photos (iNaturalist, Wikimedia Commons).

## Lancer en local

Les modules ES demandent un serveur web (pas d'ouverture directe du fichier) :

```sh
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Paramètres d'URL utiles : `?open` (livre ouvert), `?region=est|tsingy|baobabs|sud`, `?species=indri`, `?night`.

## Fichiers

- `index.html` : interface en papier (CSS) et carte d'import.
- `app.js` : interface, fiches, carnet, visite guidée, sélection des pièces.
- `scene.js` : le monde 3D (sol imprimé, régions, pièces, vie, caméra).
- `pieces.js` : les pièces de papier dessinées (animaux, plantes, décor).
- `data.js` : contenu éditorial (régions, espèces).
- `sound.js` : ambiances sonores procédurales.
- `harness.js`, `lib/` : moteur papercraft (licence dans `lib/LICENSE-papercraft`).
- `vendor/` : three.js (licence MIT dans `vendor/LICENSE-three`).
