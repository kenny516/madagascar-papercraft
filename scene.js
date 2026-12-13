// Madagascar en pop-up : le monde de papier (sol imprimé, six régions, pièces vedettes, remplissage, vie) et la
// caméra qui glisse d'une région à l'autre. L'interface (app.js) pilote la caméra via `cam` et lit `featured`.
//
// FICHE PAPIER (SKILL.md section 3)
// BRIEF    Madagascar, l'Île Rouge : découverte de la faune et de la flore, quatre milieux (forêt humide de l'Est,
//          Tsingy, Allée des Baobabs, forêt épineuse du Sud). Ton : livre animé pédagogique, chaleureux, en plein jour.
// SUBJECT  un grand livre pop-up où chaque région est un diorama ; on touche les pièces pour ouvrir leur fiche.
// STOCK    carton crème mat, fibre discrète ; prints en 3-6 couches découpées.
// PALETTE  sol latérite pâle #dac6a3 ; latérite #b8643e / #8f4a2e (route, termitières) ; verts mats #4e7a4c #628f50
//          #3a5f42 ; calcaire #a9a59b ; écorce de baobab #b98c6c ; bush #7f9a5a ; accents corail #e07a3a, rouge
//          jeunes pousses #c8573a, crème #f2e4c6 ; encre #3b2418 ; ombre ambrée #9a5a32.
// LIGHT    clé chaude de côté (azimut ~55°, 45° de haut), fill frontal ~0.27, ombres ambre ; ambiances coucher / nuit.
// LENS     fov 26, pitch 46-52°, bande nette ~0.3 en région (élargie en vue d'ensemble), flou max 16 px.
// GROUND   latérite pâle, régions en papier déchiré (mousse, calcaire, sable ocre, sable pâle), pistes rouges.
// LIFE     papillons (Est, Sud), vol de perroquets vasa, ombres de nuages, feuilles qui tombent, lucioles la nuit.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { polarCameraPos } from 'papercraft/lib/paper-motion.js';
import { createHarness, MOODS } from './harness.js';
import { REGIONS, SPECIES } from './data.js';
import * as K from './pieces.js';
import { C } from './pieces.js';

// laisse la couverture du livre s'afficher avant la construction (quelques secondes de calcul)
await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 40)));

const BOUNDS = { x0: -82, x1: 82, z0: -70, z1: 66 };
const OVERVIEW = { x: 13, z: 2, y: 1.5, dist: 146, pitch: 54, azim: 0 };
const H = createHarness({
  ground: C.ground, bounds: BOUNDS, autoOpen: false, roam: true, crossTurn: 30,
  view: { pitch: OVERVIEW.pitch, dist: OVERVIEW.dist, target: [OVERVIEW.x, OVERVIEW.y, OVERVIEW.z] },
  light: { leak: '#9a5a32', shadowExtent: 82, mapSize: 4096 },
  lens: { haze: '#dcc59f', hazeStart: 60, hazeEnd: 180, hazeAmount: 0.22 },
  moods: { ...MOODS, golden: { ...MOODS.golden, post: { ...MOODS.golden.post, haze: '#e6b47c' } } },
});
const REG = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

// ---- placement helpers ------------------------------------------------------------------------------------------
let rnd = P2.rng(11);
const yawCard = () => (rnd() - 0.5) * 0.36;                                   // la caméra regarde vers -z (azimut 0)
const yawCross = () => (rnd() < 0.5 ? -1 : 1) * (0.42 + rnd() * 0.18);
const placed = [];                                                             // [x, z, r] : rien ne se chevauche
const roomAt = (x, z, r) => placed.every(([px, pz, pr]) => Math.hypot(x - px, z - pz) > r + pr);
const take = (x, z, r) => placed.push([x, z, r]);

// pistes de latérite (lignes directrices) : Allée des Baobabs -> Tsingy, et la grande piste vers le Sud et l'Est
const ROADS = [
  P2.pathLine([[-31, 66], [-28, 40], [-25.2, 24], [-25.4, 14], [-25.6, 4], [-27.5, -6], [-25, -14], [-21, -18]]),
  P2.pathLine([[-25.3, 21], [-14, 24], [-2, 20.5], [8, 18], [20, 17.5], [31, 12], [35, 2], [36, -5]]),
  P2.pathLine([[-3.6, 21], [-5, 14], [-4, 8], [-2, 4]]),                       // la route des Hautes Terres (type RN7)
];
const roadDist = (x, z) => Math.min(...ROADS.map((r) => r.dist(x, z)));

// ---- 1. le sol imprimé --------------------------------------------------------------------------------------------
const blob = (cx, cz, rx, rz, seed) => { const r = P2.rng(seed), p1 = r() * 6, p2 = r() * 6; return Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2, k = 1 + 0.1 * Math.sin(3 * a + p1) + 0.07 * Math.sin(5 * a + p2); return [cx + Math.cos(a) * rx * k, cz + Math.sin(a) * rz * k]; }); };
const PATCH = { est: [C.estGround, 21, 19], tsingy: [C.tsGround, 19, 16], baobabs: [C.baGround, 17, 19], sud: [C.suGround, 22, 17], hautes: [C.htGround, 11, 14], lagon: [C.sea, 17, 15] };
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, bandOf, drifts }) => {
  washes([C.ground, '#d2b48f', '#e2d2b2', '#cfae86']);
  for (const reg of REGIONS) {                                                // les milieux : papier déchiré, un ton par région
    const [col, rx, rz] = PATCH[reg.id];
    if (reg.id === 'lagon') {                                                 // une plage de sable autour du lagon, puis l'eau
      torn(blob(reg.x, reg.z, rx * 1.3, rz * 1.28, 77), P2.rgba(P2.shade(C.sand, -0.1), 0.8));
      torn(blob(reg.x, reg.z, rx * 1.22, rz * 1.2, 78), C.sand, 'rgba(255,250,236,0.5)');
      torn(blob(reg.x, reg.z, rx * 1.02, rz * 1.02, 79), C.seaL);
      torn(blob(reg.x, reg.z, rx, rz, 80), col, 'rgba(240,250,246,0.55)');
      torn(blob(reg.x + 3, reg.z - 2, rx * 0.55, rz * 0.5, 81), P2.rgba(C.seaD, 0.6));
      continue;
    }
    torn(blob(reg.x, reg.z, rx * 1.08, rz * 1.08, reg.x * 7 + 1), P2.rgba(P2.shade(col, 0.12), 0.75));
    torn(blob(reg.x, reg.z, rx, rz, reg.x * 3 + 5), col);
    torn(blob(reg.x + 2, reg.z - 1, rx * 0.55, rz * 0.5, reg.z * 5 + 9), P2.rgba(P2.shade(col, -0.08), 0.6), 'rgba(255,248,230,0.4)');
  }
  // marques propres à chaque milieu
  const inR = (id, x, z, k = 0.95) => { const [, rx, rz] = PATCH[id], R = REG[id]; return ((x - R.x) / (rx * k)) ** 2 + ((z - R.z) / (rz * k)) ** 2 < 1; };
  for (let i = 0; i < 9000; i++) {
    const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0);
    const px = X(x), pz = Z(z);
    if (inR('est', x, z)) {                                                   // mousse et feuilles mortes
      g.fillStyle = r() < 0.6 ? P2.rgba('#6f8450', 0.5) : P2.rgba('#a36a3e', 0.45);
      g.beginPath(); g.ellipse(px, pz, (0.18 + r() * 0.25) * ppu, (0.1 + r() * 0.12) * ppu, r() * 3, 0, 7); g.fill();
    } else if (inR('tsingy', x, z)) {                                         // fissures du calcaire
      if (r() < 0.35) { g.strokeStyle = P2.rgba(C.limeD, 0.45); g.lineWidth = 0.07 * ppu; g.beginPath(); g.moveTo(px, pz); g.lineTo(px + (r() - 0.5) * ppu * 1.6, pz + (r() - 0.5) * ppu * 0.8); g.lineTo(px + (r() - 0.5) * ppu * 2.4, pz + (r() - 0.5) * ppu * 1.2); g.stroke(); }
      else { g.fillStyle = P2.rgba(r() < 0.5 ? '#e2ddd0' : '#8f8a80', 0.5); g.beginPath(); g.arc(px, pz, (0.06 + r() * 0.08) * ppu, 0, 7); g.fill(); }
    } else if (inR('hautes', x, z)) {                                         // herbe verte, latérite à nu, petites rizières
      const q = r();
      if (q < 0.5) { g.strokeStyle = P2.rgba(r() < 0.6 ? '#7f9446' : '#a3a95e', 0.5); g.lineWidth = 0.06 * ppu; g.beginPath(); g.moveTo(px, pz); g.lineTo(px + (r() - 0.5) * 4, pz - 4 - r() * 5); g.stroke(); }
      else if (q < 0.8) { g.fillStyle = P2.rgba(r() < 0.6 ? C.laterite : C.brick, 0.42); g.beginPath(); g.ellipse(px, pz, (0.1 + r() * 0.2) * ppu, (0.06 + r() * 0.1) * ppu, r() * 3, 0, 7); g.fill(); }
      else if (q < 0.84) { g.fillStyle = P2.rgba(r() < 0.5 ? C.paddy : C.riceL, 0.55); g.fillRect(px, pz, (0.5 + r() * 0.6) * ppu, (0.25 + r() * 0.2) * ppu); }
    } else if (inR('lagon', x, z)) {                                          // rides et reflets de l'eau
      g.strokeStyle = P2.rgba(r() < 0.6 ? C.foam : C.seaD, 0.4); g.lineWidth = 0.06 * ppu; g.beginPath(); g.moveTo(px, pz); g.quadraticCurveTo(px + 0.4 * ppu, pz - 0.15 * ppu, px + 0.8 * ppu, pz); g.stroke();
    } else if (inR('lagon', x, z, 1.25)) {                                    // la plage : grains et coquillages
      g.fillStyle = P2.rgba(r() < 0.7 ? '#cdb586' : '#f6ecd6', 0.55); g.beginPath(); g.arc(px, pz, (0.04 + r() * 0.07) * ppu, 0, 7); g.fill();
    } else if (inR('baobabs', x, z) || inR('sud', x, z)) {                    // sable, gravillons rouges, brins secs
      if (r() < 0.5) { g.fillStyle = P2.rgba(r() < 0.5 ? C.laterite : '#f3e6c8', 0.45); g.beginPath(); g.arc(px, pz, (0.05 + r() * 0.08) * ppu, 0, 7); g.fill(); }
      else { g.strokeStyle = P2.rgba('#b38a45', 0.5); g.lineWidth = 0.06 * ppu; g.beginPath(); g.moveTo(px, pz); g.lineTo(px + (r() - 0.5) * 6, pz - 5 - r() * 6); g.stroke(); }
    } else if (r() < 0.5) {                                                   // savane entre les régions
      g.strokeStyle = P2.rgba(r() < 0.5 ? '#a88a52' : '#8f8f5a', 0.45); g.lineWidth = 1.4; g.beginPath(); g.moveTo(px, pz); g.lineTo(px + (r() - 0.5) * 4, pz - 4 - r() * 5); g.stroke();
    }
  }
  // les pistes : bande de latérite déchirée, ornières plus sombres, bords poudreux
  for (const road of ROADS) {
    torn(bandOf(road.pts, 2.15), P2.rgba(P2.shade(C.road, 0.25), 0.7));
    torn(bandOf(road.pts, 1.6), C.road, 'rgba(250,232,205,0.55)');
    for (const off of [-0.55, 0.55]) {
      g.strokeStyle = P2.rgba(C.lateriteD, 0.4); g.lineWidth = 0.22 * ppu; g.lineCap = 'round'; g.beginPath();
      road.pts.forEach(([x, z], i) => { const [ax, az] = road.pts[Math.max(0, i - 1)], [bx, bz] = road.pts[Math.min(road.pts.length - 1, i + 1)], n = Math.hypot(bx - ax, bz - az) || 1, ox = -(bz - az) / n * off, oz = (bx - ax) / n * off; (i ? g.lineTo : g.moveTo).call(g, X(x + ox), Z(z + oz)); });
      g.stroke();
    }
  }
  drifts((x, y) => { g.fillStyle = r() < 0.5 ? P2.rgba('#c8452d', 0.6) : P2.rgba('#f3e6c8', 0.7); for (let q = 0; q < 5; q++) { const t = q / 5 * 6.283; g.beginPath(); g.arc(x + Math.cos(t) * 2, y + Math.sin(t) * 2, 1.4, 0, 7); g.fill(); } }, { n: 2600 });
});

// ---- 2. une pièce sur la page ------------------------------------------------------------------------------------
const VAR = {};    // variantes partagées : une impression, plusieurs cartes
function variant(kind, make, n = 4, cross = false) {
  if (!VAR[kind]) VAR[kind] = Array.from({ length: n }, (_, i) => { const [pts, paint] = make(1000 + i * 37 + kind.length * 101); return { pts, paint, mat: H.printed(pts, paint, { cross }) }; });
  return VAR[kind][Math.floor(rnd() * n)];
}
function put(kind, x, z, { cross = false, scale = 1, sway = 0, make, n = 4, r = 1.2 } = {}) {
  const v = variant(kind, make, n, cross);
  take(x, z, r * scale);
  return H.popup(v.pts, v.paint, { x, z, materials: v.mat, cross, yaw: cross ? yawCross() : yawCard(), scale: scale * (0.88 + rnd() * 0.24), sway });
}
const FILL = {
  rainTree: { make: (s) => K.rainTree(s, { h: 11 }), cross: true, r: 3.2, sway: 0.5, tall: true },
  fern: { make: (s) => K.treeFern(s), cross: true, r: 2.4, sway: 0.7, tall: true },
  ravinala: { make: (s) => K.ravinala(s, { h: 8 }), r: 2.6, sway: 0.4, tall: true },
  rainBush: { make: (s) => K.rainBush(s, { flowers: s % 2 ? '#c8452d' : '#e8a2b4' }), r: 1.8, sway: 0.5 },
  rainBushPlain: { make: (s) => K.rainBush(s, { w: 5.2, flowers: null }), r: 2.0, sway: 0.4 },
  fernTuft: { make: (s) => K.fernTuft(s), r: 1.3, sway: 0.6 },
  mossRock: { make: (s) => K.rock(s, { col: '#8d8a6a' }), r: 1.4 },
  tsingy: { make: (s) => K.tsingyBlade(s, { w: 6, h: 7.5 }), r: 2.8, tall: true },
  limeRock: { make: (s) => K.rock(s, { col: C.lime, w: 3.4 }), r: 1.5 },
  pachy: { make: (s) => K.pachypodium(s, { h: 5.2 }), cross: true, r: 1.5, tall: true },
  euphorbia: { make: (s) => K.euphorbia(s), r: 1.4 },
  kily: { make: (s) => K.kily(s), cross: true, r: 3.2, sway: 0.3, tall: true },
  baobab: { make: (s) => K.baobab(s, { h: 15 + (s % 3) * 1.5 }), cross: true, r: 2.6, tall: true },
  bottle: { make: (s) => K.bottleBaobab(s), cross: true, r: 2.2, tall: true },
  grass: { make: (s) => K.dryGrass(s), r: 1.1, sway: 0.7 },
  grassPale: { make: (s) => K.dryGrass(s, { col: '#d8bd7a' }), r: 1.1, sway: 0.7 },
  termite: { make: (s) => K.termite(s), r: 1.4 },
  redRock: { make: (s) => K.rock(s), r: 1.4 },
  didierea: { make: (s) => K.didierea(s), cross: true, r: 2.4, sway: 0.2, tall: true },
  aloe: { make: (s) => K.aloe(s), r: 1.6, sway: 0.2 },
  aloeTall: { make: (s) => K.aloe(s, { h: 3.6, tall: true }), r: 1.5, sway: 0.2 },
  coconut: { make: (s) => K.coconut(s, { h: 8 + (s % 3) }), cross: true, r: 2.4, sway: 0.4, tall: true },
  mangroveS: { make: (s) => K.mangrove(s, { h: 4.5 }), cross: true, r: 2.2, sway: 0.2, tall: true },
  pirogue: { make: () => K.pirogue(), r: 2.6, sway: 0.25, n: 1 },
  wave: { make: (s) => K.waveCrest(s), r: 1.6, sway: 0.5 },
  coralS: { make: (s) => K.coral(s, { w: 3 }), r: 1.7 },
  seaRock: { make: (s) => K.rock(s, { col: '#7d8a86', w: 2.6 }), r: 1.3 },
  tapiaS: { make: (s) => K.tapia(s, { h: 4 + (s % 3) * 0.6 }), cross: true, r: 2.0, sway: 0.25, tall: true },
  house: { make: (s) => K.highHouse(s, { tone: ((s % 3) - 1) * 0.06 }), r: 2.4, n: 3, tall: true },
  paddy: { make: (s) => K.riceTerraces(s, { w: 5, h: 2.2, tiers: 3 }), r: 2.6 },
  graniteRock: { make: (s) => K.rock(s, { col: C.granite, w: 2.8 }), r: 1.3 },
  greenGrass: { make: (s) => K.dryGrass(s, { col: '#9aa651' }), r: 1.1, sway: 0.7 },
};
const fill = (kind, x, z, scale = 1) => { const f = FILL[kind]; return put(kind, x, z, { cross: !!f.cross, scale, sway: f.sway || 0, make: f.make, r: f.r, n: f.n || 4 }); };

// ---- 3. les pièces vedettes (cliquables) -------------------------------------------------------------------------
export const featured = {};          // id -> { handles: [...], x, z, height, sp }
const LIFE = { flowers: [], est: [] };
const BUILD = {
  indri: (x, z) => [H.popup(...K.indri(), { x, z, yaw: 0.05, scale: 1.05 })],
  chameleon: (x, z) => [H.popup(...K.chameleon(), { x, z, yaw: -0.1, scale: 1.15 })],
  ravinala: (x, z) => [H.popup(...K.ravinala(77, { h: 11 }), { x, z, yaw: 0.08, sway: 0.3 })],
  orchid: (x, z) => [H.popup(...K.orchid(5), { x, z, yaw: -0.12, scale: 1.05 })],
  fern: (x, z) => [H.popup(...K.treeFern(31, { h: 9 }), { x, z, cross: true, yaw: 0.5, sway: 0.5 })],
  ayeaye: (x, z) => [H.popup(...K.ayeaye(), { x, z, yaw: 0.12, scale: 1.1 })],
  tsingyLandmark: (x, z) => H.stack(x, z, [
    { ...pp(K.tsingyBlade(501, { w: 13, h: 11, tone: -0.12, peaks: 5 })), d: 0 },
    { ...pp(K.tsingyBlade(502, { w: 11, h: 8.5, tone: -0.02, peaks: 4 })), d: 1.1, dx: -1.2 },
    { ...pp(K.tsingyBlade(503, { w: 9, h: 6, tone: 0.08, peaks: 4 })), d: 2.2, dx: 1.4 },
  ], { yaw: 0.04 }),
  sifaka: (x, z) => [H.popup(...K.sifaka(), { x, z, yaw: 0.1, scale: 1.05 })],
  pachypodium: (x, z) => [H.popup(...K.pachypodium(61, { h: 6.8 }), { x, z, cross: true, yaw: -0.48, sway: 0.2 })],
  baobabHero: (x, z) => [H.popup(...K.baobab(88, { h: 19, fat: 1.25 }), { x, z, cross: true, yaw: 0.46, sway: 0.1 })],
  zebu: (x, z) => [
    H.popup(...K.cart(), { x: x + 2.9, z: z - 0.3, yaw: 0.04, scale: 1.05 }),
    H.popup(...K.zebu(3, { coat: '#ddd0b6' }), { x, z: z + 0.5, yaw: 0.06, scale: 1.1 }),
    H.popup(...K.zebu(4, { coat: '#a5583a' }), { x: x - 0.6, z: z - 0.6, yaw: 0.02, scale: 1.05 })],
  fossa: (x, z) => [H.popup(...K.fossa(), { x, z, yaw: -0.08, scale: 1.2 })],
  catta: (x, z) => [H.popup(...K.catta(1), { x, z, yaw: 0.05, scale: 0.95 }), H.popup(...K.catta(2, { flip: true }), { x: x + 2.2, z: z - 1.3, yaw: -0.1, scale: 0.82 }), H.popup(...K.catta(3), { x: x - 2.0, z: z - 1.6, yaw: 0.1, scale: 0.7 })],
  tortoise: (x, z) => [H.popup(...K.tortoise(), { x, z, yaw: 0.1, scale: 1.55 }), H.popup(...K.tortoise(), { x: x + 2.3, z: z - 1.4, yaw: -0.2, scale: 1.1 })],
  didierea: (x, z) => [H.popup(...K.didierea(71, { h: 9 }), { x, z, cross: true, yaw: 0.45, sway: 0.15 })],
  aloeHero: (x, z) => [H.popup(...K.aloe(41, { h: 4.4, tall: true }), { x, z, yaw: -0.1, scale: 1.2, sway: 0.15 })],
  terraces: (x, z) => [
    ...H.stack(x, z, [
      { ...pp(K.riceTerraces(601, { w: 13, h: 6.5, tiers: 5, flooded: 0.3 })), d: 0 },
      { ...pp(K.riceTerraces(602, { w: 10.5, h: 4.4, tiers: 4, flooded: 0.5 })), d: 1.2, dx: 1.4 },
      { ...pp(K.riceTerraces(603, { w: 8, h: 2.4, tiers: 2, flooded: 0.7 })), d: 2.4, dx: -1.6 },
    ], { yaw: -0.03 }),
    H.popup(...K.highHouse(604), { x: x + 7.6, z: z + 1.4, yaw: -0.1, scale: 0.95 })],
  tapia: (x, z) => [H.popup(...K.tapia(71, { h: 6.2 }), { x, z, cross: true, yaw: 0.46, sway: 0.2 })],
  mantella: (x, z) => [H.popup(...K.mantella(), { x, z, yaw: -0.08, scale: 1.1 })],
  brevicaule: (x, z) => [H.popup(...K.brevicaule(3), { x, z, yaw: 0.08, scale: 1.1 })],
  // cachés : à taille réelle du décor, sans rien qui les signale
  uroplatus: (x, z) => (H.popup(...K.fernTuft(808), { x: x + 1.5, z: z - 0.6, yaw: -0.1, scale: 0.8, sway: 0.5 }), [H.popup(...K.uroplatus(), { x, z, yaw: 0.12, scale: 0.95 })]),
  brookesia: (x, z) => (H.popup(...K.rock(809, { col: C.lime, w: 2.6 }), { x: x - 1.9, z: z - 0.5, yaw: 0.1 }), [H.popup(...K.brookesia(), { x, z, yaw: -0.08, scale: 0.9 })]),
  langaha: (x, z) => (H.popup(...K.dryGrass(810), { x: x - 1.2, z: z + 0.4, yaw: 0.1, sway: 0.6 }), [H.popup(...K.langaha(), { x, z, yaw: 0.06, scale: 1.05, sway: 0.2 })]),
  landibe: (x, z) => (H.popup(...K.dryGrass(811, { col: '#9aa651' }), { x: x + 1.3, z: z - 0.5, yaw: -0.1, sway: 0.6 }), [H.popup(...K.landibe(), { x, z, yaw: 0.06, scale: 0.95, sway: 0.25 })]),
  // nocturnes : ils restent pliés à plat tant qu'il fait jour (app.js les lève à la nuit)
  microcebe: (x, z) => [H.popup(...K.microcebe(), { x, z, yaw: 0.05, scale: 1.5 })],
  lepilemur: (x, z) => [H.popup(...K.lepilemur(), { x, z, yaw: -0.05, scale: 1.3 })],
  // côte et lagon
  humpback: (x, z) => [H.popup(...K.humpback(), { x, z, yaw: 0.06, scale: 1.25, sway: 0.1 })],
  whaleShark: (x, z) => [H.popup(...K.whaleShark(), { x, z, yaw: -0.08, scale: 1.15, sway: 0.15 })],
  seaTurtle: (x, z) => [H.popup(...K.seaTurtle(), { x, z, yaw: 0.1, scale: 1.2, sway: 0.2 })],
  mangrove: (x, z) => [H.popup(...K.mangrove(63, { h: 7 }), { x, z, cross: true, yaw: 0.45, sway: 0.15 })],
  coral: (x, z) => [H.popup(...K.coral(65), { x, z, yaw: -0.05, scale: 1.15 })],
  clownfish: (x, z) => (H.popup(...K.coral(66, { w: 2.6 }), { x: x + 1.4, z: z - 0.7, yaw: 0.08, scale: 0.75 }), [H.popup(...K.clownfish(), { x, z, yaw: -0.06, scale: 0.85, sway: 0.4 })]),
  tenrec: (x, z) => [H.popup(...K.tenrec(), { x, z, yaw: 0.05, scale: 1.3 })],
  ghostCrab: (x, z) => [H.popup(...K.ghostCrab(), { x, z, yaw: 0.05, scale: 1.5 })],
};
function pp([pts, paint]) { return { pts, paint }; }
for (const sp of SPECIES) {
  const R = REG[sp.region], x = R.x + sp.at[0], z = R.z + sp.at[1];
  const handles = BUILD[sp.piece](x, z);
  let height = 0; for (const h of handles) height = Math.max(height, h.size * 12);
  featured[sp.id] = { handles, x, z, height: Math.max(2.5, Math.min(height, 12)), sp };
  take(x, z, sp.piece === 'tsingyLandmark' || sp.piece === 'terraces' ? 7 : sp.piece === 'humpback' ? 4.2 : sp.piece === 'zebu' ? 4.2 : sp.piece === 'catta' ? 3.4 : sp.cache ? 2.2 : 2.6);
  if (sp.region === 'est') LIFE.est.push([x, z]);
}

// ---- 4. chaque région : décor de fond, groupes, sous-bois ----------------------------------------------------------
const MENU = {
  est: { back: ['rainTree', 'rainTree', 'rainTree', 'fern', 'ravinala'], mid: ['rainBush', 'rainBushPlain', 'fern', 'rainBush'], low: ['fernTuft', 'fernTuft', 'rainBush', 'mossRock'], n: [16, 16, 26] },
  tsingy: { back: ['tsingy', 'tsingy', 'tsingy', 'kily'], mid: ['tsingy', 'euphorbia', 'pachy', 'limeRock'], low: ['limeRock', 'grassPale', 'euphorbia', 'grass'], n: [14, 12, 20] },
  baobabs: { back: ['baobab', 'baobab', 'kily', 'bottle'], mid: ['bottle', 'termite', 'grass', 'kily'], low: ['grass', 'grass', 'redRock', 'termite', 'grassPale'], n: [10, 10, 24] },
  sud: { back: ['didierea', 'didierea', 'kily', 'bottle', 'aloeTall'], mid: ['didierea', 'aloe', 'euphorbia', 'aloeTall'], low: ['aloe', 'euphorbia', 'grassPale', 'redRock'], n: [12, 14, 24] },
  hautes: { back: ['tapiaS', 'tapiaS', 'house', 'paddy'], mid: ['tapiaS', 'graniteRock', 'greenGrass', 'paddy'], low: ['greenGrass', 'greenGrass', 'redRock', 'graniteRock'], n: [9, 9, 18] },
  lagon: { back: ['coconut', 'coconut', 'mangroveS', 'coconut'], mid: ['wave', 'pirogue', 'coralS', 'wave'], low: ['wave', 'wave', 'seaRock', 'coralS'], n: [10, 9, 16] },
};
for (const reg of REGIONS) {
  rnd = P2.rng(reg.x * 31 + reg.z * 17 + 400);
  const [, rx, rz] = PATCH[reg.id], M = MENU[reg.id];
  const tryPlace = (list, count, zone) => {
    for (let i = 0, tries = 0; i < count && tries < count * 40; tries++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      let x = reg.x + Math.cos(a) * rx * rr * 1.02, z = reg.z + Math.sin(a) * rz * rr * 1.02;
      const dz = z - reg.z;
      if (zone === 'back' && dz > -2 && Math.abs(x - reg.x) < rx * 0.62) continue;          // grands sujets derrière / sur les côtés
      if (zone === 'mid' && dz > 6 && Math.abs(x - reg.x) < rx * 0.4) continue;
      const kind = list[Math.floor(rnd() * list.length)], f = FILL[kind];
      if (reg.id === 'lagon' && f.tall) {                                                     // les arbres sur la plage, jamais chez les voisins
        const k = 1.05 + rnd() * 0.12; x = reg.x + Math.cos(a) * rx * k; z = reg.z + Math.sin(a) * rz * k;
        if (REGIONS.some((o) => { if (o.id === 'lagon') return false; const [, ox, oz] = PATCH[o.id]; return ((x - o.x) / (ox * 1.25)) ** 2 + ((z - o.z) / (oz * 1.25)) ** 2 < 1; })) continue;
      }
      if (roadDist(x, z) < 2.2 + (f.tall ? 1.2 : 0) || !roomAt(x, z, f.r)) continue;
      if (f.tall && dz > 4 && Math.abs(x - reg.x) < rx * 0.75) continue;                      // jamais de grand sujet devant la scène
      fill(kind, x, z); i++;
      if (kind === 'rainBush' || kind === 'aloe' || kind === 'aloeTall') LIFE.flowers.push([x, z]);
    }
  };
  tryPlace(M.back, M.n[0], 'back'); tryPlace(M.mid, M.n[1], 'mid'); tryPlace(M.low, M.n[2], 'low');
}
// l'allée : des baobabs alignés des deux côtés de la piste, du fond vers l'avant
rnd = P2.rng(909);
for (const z of [-9, -3, 3.5, 9, 36, 43, 50]) {                                  // jamais entre la caméra et la scène
  const road = ROADS[0];
  let best = null, bd = 1e9; for (const p of road.pts) { const d = Math.abs(p[1] - z); if (d < bd) { bd = d; best = p; } }
  for (const s of [-1, 1]) { const x = best[0] + s * (4.2 + rnd() * 1.2), zz = z + (rnd() - 0.5) * 2; if (roomAt(x, zz, 2.2)) fill('baobab', x, zz, 0.85 + rnd() * 0.25); }
}
// entre les régions : savane clairsemée (herbes, rochers, termitières, kily)
rnd = P2.rng(5150);
const inPatch = (x, z) => REGIONS.some((reg) => { const [, rx, rz] = PATCH[reg.id], k = reg.id === 'lagon' ? 1.32 : 1.05; return ((x - reg.x) / (rx * k)) ** 2 + ((z - reg.z) / (rz * k)) ** 2 < 1; });
for (let gz = BOUNDS.z0 + 4; gz < BOUNDS.z1 - 2; gz += 5.2) for (let gx = BOUNDS.x0 + 4; gx < BOUNDS.x1 - 4; gx += 5.2) {
  const x = gx + (rnd() - 0.5) * 4, z = gz + (rnd() - 0.5) * 4, n = 0.5 + 0.3 * Math.sin(x * 0.11 + 1) * Math.sin(z * 0.13 + 2) + 0.2 * Math.sin(x * 0.05 - z * 0.07);
  if (inPatch(x, z) || n < 0.42 || roadDist(x, z) < 2.6) continue;
  const pick = rnd(), kind = n > 0.75 && pick < 0.35 ? 'kily' : pick < 0.45 ? 'grass' : pick < 0.6 ? 'grassPale' : pick < 0.72 ? 'redRock' : pick < 0.84 ? 'termite' : pick < 0.92 ? 'bottle' : 'rainBushPlain';
  if (roomAt(x, z, FILL[kind].r)) fill(kind, x, z);
}

// ---- 5. un monde vivant -------------------------------------------------------------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 23, wind: [0.9, 0.4] });
life.flyers({ count: 14, colors: ['#e07a3a', '#4f9ac0', '#e8c35a', '#c8452d'], anchors: LIFE.flowers.slice(0, 14), roam: 1.3 });           // papillons
life.flyers({ count: 18, glow: 1.3, size: 0.1, colors: ['#ffd27a', '#ffe7a0'], anchors: LIFE.est, roam: 2.2, height: [0.4, 1.6], day: 0, night: 1 });   // lucioles
life.flock({ size: 5, height: 5.2, colors: ['#4a4440', '#5a5450'], every: 22 });                                                              // perroquets vasa
life.fallers({ count: 26, colors: [C.greenB, '#a36a3e', C.ochre, '#7d8a46'], size: [0.18, 0.28], land: 8 });
life.cloudShadows({ count: 5, alpha: 0.12 });
life.reset(H.target);
H.onStep((t, dt) => life.update(dt, H.target));
H.onRestart(() => life.reset(H.target));
export function setNightLife(k) { life.setNight(k); }

// ---- 6. la caméra : elle glisse vers son but, dérive à peine, et ajuste la lentille à la distance ----------------------
export const cam = { cur: { ...OVERVIEW }, goal: { ...OVERVIEW }, k: 1.6, OVERVIEW, BOUNDS, focus: null, fcur: [OVERVIEW.x, OVERVIEW.y, OVERVIEW.z] };
const lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
H.setCameraController((t, dt, ctx) => {
  const a = 1 - Math.exp(-dt * cam.k), c = cam.cur, g = cam.goal;
  for (const key of ['x', 'z', 'y', 'dist', 'pitch', 'azim']) c[key] += (g[key] - c[key]) * a;
  const pos = polarCameraPos({ target: [c.x, c.y, c.z], azim: c.azim + Math.sin(t * 0.07) * 0.025, pitchDeg: c.pitch, dist: c.dist, time: t, drift: 0.12 });
  ctx.target.set(c.x, c.y, c.z); ctx.camera.position.set(...pos); ctx.camera.lookAt(ctx.target);
  const fg = cam.focus || [c.x, c.y, c.z], fc = cam.fcur;                     // la mise au point suit le sujet choisi
  for (let i = 0; i < 3; i++) fc[i] += (fg[i] - fc[i]) * a;
  ctx.setFocus(fc[0], fc[1], fc[2]);
  if (ctx.target.distanceTo(ctx.shadowAt) > 3) { ctx.shadowAt.copy(ctx.target); ctx.fitShadow(ctx.lights, ctx.shadowAt); }
  const far = sstep(48, 115, c.dist), o = ctx.post.o;
  o.focusBand = lerp(0.3, 0.62, far); o.ramp = lerp(0.32, 0.4, far); o.maxBlur = lerp(16, 8, far);
  o.hazeStart = lerp(34, 70, far); o.hazeEnd = lerp(95, 190, far);
});

H.start();
export { H, REG };
