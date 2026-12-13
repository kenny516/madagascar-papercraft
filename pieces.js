// Les pièces de papier de Madagascar : chaque fonction renvoie [contour, impression] (unités du monde, y vers le haut,
// pied sur y = 0). Elles sont dessinées pour ce sujet : silhouettes trapues, impressions en couches de papier découpé
// (P2.drawnPiece : chaque remplissage est une couche avec sa lèvre et son ombre), un accent contrasté par pièce.
import * as P2 from 'papercraft/lib/paperkit-2d.js';

const D = P2.draw2, PI = Math.PI;
const leaf = P2.fillLeaf, limb = P2.fillLimb;
// une marge autour du dessin : le contour est tracé d'après ce qui est réellement dessiné
// base : la couleur des creux que le contour enferme (entre branches, feuilles, pattes) ; sans elle ils restent
// papier nu et se lisent comme des trous crème
const piece = (draw, o) => {
  const [pts, paint] = P2.drawnPiece(draw, { ...o, w: o.w * 1.5, h: o.h * 1.3 });
  return [pts, o.base ? (P) => { P.fill(o.base); paint(P); } : paint];
};

// ---- palette (dérivée du sujet : latérite rouge, verts de forêt humide mats, calcaire gris, bush ocre) -------------
export const C = {
  ground: '#dac6a3', laterite: '#b8643e', lateriteD: '#8f4a2e', road: '#c47a52', cream: '#f2e4c6', ink: '#3b2418',
  // est
  estGround: '#b5b58b', moss: '#7d8f5a', green: '#4e7a4c', greenB: '#628f50', greenD: '#3a5f42', young: '#c8573a', fern: '#5f8a52', bark: '#6b4c38',
  // tsingy
  tsGround: '#c8c2b3', lime: '#a9a59b', limeL: '#c4bfb2', limeD: '#77736c',
  // baobabs
  baGround: '#dcc08e', baobab: '#b98c6c', baobabD: '#93694f', olive: '#7d8a46', grass: '#c9a253',
  // sud
  suGround: '#e2cfa5', spiny: '#7f9a5a', spinyL: '#a3b06a', aloe: '#7a9a7c', coral: '#e07a3a', ochre: '#d9a441',
  // côte et lagon
  sea: '#6fa8a6', seaD: '#3f7d86', seaL: '#a9d1c6', foam: '#f4f0e2', sand: '#ead7ab', mangrove: '#3d6b4a', reef: '#e08a6a',
  // hautes terres
  htGround: '#aeb27c', rice: '#7fa043', riceL: '#a7c25a', paddy: '#a3c7bb', brick: '#a4503a', quartz: '#e4d8c8', granite: '#8f8b80',
};

// ---------------------------------------------------------------------------------------------------------------
// FLORE
// ---------------------------------------------------------------------------------------------------------------

/** Grand arbre de la forêt humide (croisé) : tronc à contreforts, couronne de lobes en trois tons, jeunes pousses rouges. */
export function rainTree(seed, { h = 11 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), w = h * 0.72;
    g.fillStyle = ink(C.bark);
    limb(g, 0, 0, 0.1, h * 0.3, 0, h * 0.58, w * 0.13, w * 0.07);
    g.fillStyle = ink(P2.shade(C.bark, -0.12)); D.poly(g, [[-w * 0.16, 0], [w * 0.16, 0], [w * 0.05, h * 0.16], [-w * 0.05, h * 0.16]]);   // contreforts
    g.fillStyle = ink(C.bark);
    for (const s of [-1, 1]) limb(g, 0, h * 0.5, s * w * 0.18, h * 0.55, s * w * 0.3, h * 0.66, w * 0.05, w * 0.025);
    const cy = h * 0.72;
    g.fillStyle = ink(C.greenD); for (let i = 0; i < 6; i++) { const a = (i / 5) * PI; D.ell(g, Math.cos(a) * w * 0.32, cy + Math.sin(a) * h * 0.13, w * 0.21, h * 0.12); }
    g.fillStyle = ink(C.green); for (let i = 0; i < 5; i++) { const a = 0.3 + (i / 4) * (PI - 0.6); D.ell(g, Math.cos(a) * w * 0.25, cy + h * 0.02 + Math.sin(a) * h * 0.1, w * 0.17, h * 0.1); }
    g.fillStyle = ink(C.greenB); for (let i = 0; i < 9; i++) { const a = r() * PI, rr = 0.2 + r() * 0.2; leaf(g, Math.cos(a) * w * rr, cy + Math.sin(a) * h * 0.12, w * 0.15, a + (r() - 0.5) * 0.8, 0.32); }
    g.fillStyle = ink(C.young); for (let i = 0; i < 5; i++) { const a = 0.4 + r() * (PI - 0.8); leaf(g, Math.cos(a) * w * 0.3, cy + Math.sin(a) * h * 0.14, w * 0.1, a, 0.34); }
    g.fillStyle = ink('#a9bf7a', 'print'); for (let i = 0; i < 7; i++) D.ell(g, (r() - 0.5) * w * 0.6, cy + (r() - 0.2) * h * 0.15, w * 0.03, w * 0.02);
  }, { w: h * 0.8, h: h * 0.98, name: 'arbre humide', base: '#2f4a34' });
}

/** Fougère arborescente (croisée) : tronc écailleux, rosace de frondes arquées avec nervures et folioles imprimées. */
export function treeFern(seed, { h = 8 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), top = h * 0.62;
    g.fillStyle = ink('#5b4636'); limb(g, 0, 0, 0.15, top * 0.5, 0, top, 0.55, 0.42);
    g.fillStyle = ink('#7a6048', 'print'); for (let y = 0.4; y < top - 0.2; y += 0.42) D.ell(g, (r() - 0.5) * 0.15, y, 0.16, 0.09);
    const fr = [[-2.6, 0.25], [-2.1, 0.75], [-1.2, 1.2], [1.2, 1.2], [2.1, 0.75], [2.6, 0.25], [-0.3, 1.45], [0.4, 1.4]];
    fr.forEach(([dx, dy], i) => {
      g.fillStyle = ink(i % 2 ? C.fern : P2.shade(C.fern, -0.12));
      leaf(g, 0, top, Math.hypot(dx, dy) * h * 0.13 + 1.4, Math.atan2(dy, dx), 0.2);
    });
    g.fillStyle = ink('#3f5f38', 'print');
    fr.forEach(([dx, dy]) => { const a = Math.atan2(dy, dx), L = Math.hypot(dx, dy) * h * 0.13 + 1.4; limb(g, 0, top, Math.cos(a) * L * 0.5, top + Math.sin(a) * L * 0.5 + 0.1, Math.cos(a) * L * 0.92, top + Math.sin(a) * L * 0.92, 0.07, 0.03, 8); });
    g.fillStyle = ink('#b4c98a', 'print'); D.ell(g, 0, top + 0.15, 0.35, 0.22);   // crosse (jeune fronde enroulée)
  }, { w: h * 0.9, h: h * 0.95, name: 'fougere', base: '#3a5a36' });
}

/** Arbre du voyageur : un éventail de feuilles-pagaies au bout de longs pétioles, sur un tronc annelé. Carte plate (fan). */
export function ravinala(seed, { h = 10 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), base = h * 0.3, n = 11;
    g.fillStyle = ink('#8d8676'); D.rect(g, -0.42, 0, 0.84, base + 0.4, 0.15);
    g.fillStyle = ink('#6e6858', 'print'); for (let y = 0.3; y < base; y += 0.36) D.rect(g, -0.42, y, 0.84, 0.06);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), a = PI * (0.12 + 0.76 * t), L = h * (0.38 + 0.06 * Math.sin(t * PI));
      const ex = Math.cos(a) * L * 0.55, ey = base + Math.sin(a) * L * 0.55;
      g.fillStyle = ink(P2.shade('#7a8f5a', -0.1)); limb(g, (t - 0.5) * 0.4, base, ex * 0.5, base + (ey - base) * 0.55, ex, ey, 0.2, 0.12, 10);
      g.fillStyle = ink(i % 2 ? '#5f8f5e' : '#6f9d60'); leaf(g, ex * 0.95, ey - Math.sin(a) * 0.1, L * 0.5, a + (r() - 0.5) * 0.05, 0.24);
    }
    g.fillStyle = ink('#c7d39a', 'print');            // nervures centrales
    for (let i = 0; i < n; i++) { const t = i / (n - 1), a = PI * (0.12 + 0.76 * t), L = h * (0.38 + 0.06 * Math.sin(t * PI)), ex = Math.cos(a) * L * 0.55, ey = base + Math.sin(a) * L * 0.55;
      limb(g, ex, ey, ex + Math.cos(a) * L * 0.2, ey + Math.sin(a) * L * 0.2, ex + Math.cos(a) * L * 0.42, ey + Math.sin(a) * L * 0.42, 0.06, 0.02, 6); }
    g.fillStyle = ink('#4a6a4a', 'print');            // déchirures des feuilles
    for (let i = 0; i < 26; i++) { const t = r(), a = PI * (0.12 + 0.76 * t), L = h * 0.4, k = 0.62 + r() * 0.3; D.rect(g, Math.cos(a) * L * k - 0.03, base + Math.sin(a) * L * k, 0.06, 0.3); }
    g.fillStyle = ink('#3f8fb0', 'print'); for (let i = 0; i < 5; i++) D.ell(g, -0.3 + i * 0.15, base + 0.25 + (i % 2) * 0.1, 0.08, 0.08);   // graines bleues
  }, { w: h * 0.95, h: h * 0.82, name: 'ravinala', base: '#3e6444' });
}

/** Orchidée comète sur une souche moussue : feuilles en lanière, étoiles crème et longs éperons. */
export function orchid(seed) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink('#6e5038'); D.rect(g, -1.2, 0, 2.4, 1.1, 0.35);
    g.fillStyle = ink('#7f9150'); D.ell(g, 0, 1.05, 1.25, 0.28);
    g.fillStyle = ink('#4f7d4a'); for (const [x, a] of [[-0.5, 2.3], [-0.2, 1.9], [0.15, 1.3], [0.45, 0.9], [0, 2.7], [0.6, 0.5]]) leaf(g, x, 1.1, 1.35, a, 0.18);
    g.fillStyle = ink('#5d7a3a'); limb(g, 0.2, 1.3, 0.6, 2.4, 1.0, 2.6, 0.08, 0.05, 8); limb(g, -0.2, 1.3, -0.7, 2.2, -1.0, 2.3, 0.08, 0.05, 8);
    for (const [x, y] of [[1.0, 2.6], [-1.0, 2.3], [0.15, 2.85]]) {
      g.fillStyle = ink('#e6dcc0'); limb(g, x, y, x + 0.1, y - 0.8, x - 0.05, y - 1.25, 0.08, 0.04, 8);    // éperon
      g.fillStyle = ink('#f3ead2'); for (let k = 0; k < 6; k++) leaf(g, x, y, 0.55, k * PI / 3 + 0.3, 0.3);
      g.fillStyle = ink('#c9b67a', 'print'); D.ell(g, x, y, 0.12, 0.12);
    }
    g.fillStyle = ink('#9aab68', 'print'); for (let i = 0; i < 6; i++) D.ell(g, (r() - 0.5) * 2, 1.05 + (r() - 0.5) * 0.2, 0.12, 0.05);
  }, { w: 3.0, h: 3.6, name: 'orchidee', base: '#4f6a3a' });
}

/** Baobab de Grandidier (croisé) : fût cylindrique lisse, couronne plate de branches courtes et touffes vertes. */
export function baobab(seed, { h = 16, fat = 1 } = {}) {
  const [pts, base] = piece((g, ink) => {
    const r = P2.rng(seed), tw = 2.4 * fat, top = h * 0.74;
    g.fillStyle = ink(C.baobab);
    D.poly(g, [[-tw * 0.62, 0], [tw * 0.62, 0], [tw * 0.5, top * 0.3], [tw * 0.48, top], [-tw * 0.46, top], [-tw * 0.5, top * 0.3]]);
    g.fillStyle = ink(C.baobabD);
    const br = [[-0.95, 0.75], [-0.6, 1.0], [-0.2, 1.1], [0.25, 1.05], [0.65, 0.95], [1.0, 0.7]];
    br.forEach(([dx, dy]) => limb(g, dx * tw * 0.35, top - 0.2, dx * tw * 0.8, top + dy * 0.9, dx * tw * 1.25 + (r() - 0.5) * 0.3, top + dy * 1.9, 0.55, 0.16, 10));
    g.fillStyle = ink(C.olive);
    br.forEach(([dx, dy]) => { const x = dx * tw * 1.25, y = top + dy * 1.9; D.ell(g, x, y + 0.25, 0.85, 0.48); });
    g.fillStyle = ink(P2.shade(C.olive, 0.18));
    br.forEach(([dx, dy], i) => { if (i % 2) return; const x = dx * tw * 1.25, y = top + dy * 1.9; D.ell(g, x + 0.2, y + 0.45, 0.5, 0.28); });
    g.fillStyle = ink(P2.shade(C.baobab, 0.16), 'print'); D.rect(g, -tw * 0.44, 0.2, tw * 0.28, top - 0.4, 0.3);    // côté éclairé
    g.fillStyle = ink(P2.shade(C.baobabD, -0.1), 'print');
    for (let i = 0; i < 9; i++) { const x = (r() - 0.5) * tw * 0.8, y = 0.5 + r() * top * 0.8; D.rect(g, x, y, 0.06, 0.8 + r() * 1.4, 0.03); }   // stries
    for (let i = 0; i < 3; i++) D.ell(g, (r() - 0.5) * tw * 0.5, 1 + r() * top * 0.6, 0.22, 0.12);                                             // cicatrices
  }, { w: Math.max(7, 6.4 * fat), h: h * 1.02, name: 'baobab', base: '#5a6233' });
  return [pts, (P) => { base(P); P.marks('dot', { color: '#f3dfc0', alpha: 0.25, size: 0.02, density: 0.5 }); }];
}

/** Petit baobab-bouteille (Adansonia za) pour le remplissage de l'Ouest et du Sud. */
export function bottleBaobab(seed, { h = 8 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), top = h * 0.66;
    g.fillStyle = ink('#a8826a');
    g.beginPath(); g.moveTo(-1.3, 0); g.bezierCurveTo(-2.0, top * 0.4, -0.7, top * 0.75, -0.45, top); g.lineTo(0.45, top); g.bezierCurveTo(0.7, top * 0.75, 2.0, top * 0.4, 1.3, 0); g.closePath(); g.fill();
    g.fillStyle = ink('#8d6a54'); for (const s of [-1, -0.4, 0.3, 1]) limb(g, s * 0.3, top - 0.1, s * 1.0, top + 1.0, s * 1.6 + (r() - 0.5) * 0.2, top + 1.6 + r() * 0.4, 0.3, 0.1, 8);
    g.fillStyle = ink('#879650'); for (const s of [-1, -0.4, 0.3, 1]) D.ell(g, s * 1.6, top + 1.75, 0.6, 0.32);
    g.fillStyle = ink('#c9a184', 'print'); D.ell(g, -0.55, top * 0.38, 0.38, top * 0.25);
  }, { w: 5.6, h: h * 1.02, name: 'baobab za', base: '#5a6233' });
}

/** Pachypodium (croisé) : tronc-bouteille gris-vert piqué d'épines, bouquet de feuilles et fleurs blanches. */
export function pachypodium(seed, { h = 6.4 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), top = h * 0.68;
    g.fillStyle = ink('#9aa08a');
    g.beginPath(); g.moveTo(-0.65, 0); g.bezierCurveTo(-1.0, top * 0.35, -0.35, top * 0.8, -0.32, top); g.lineTo(0.32, top); g.bezierCurveTo(0.35, top * 0.8, 1.0, top * 0.35, 0.65, 0); g.closePath(); g.fill();
    g.fillStyle = ink('#4f7a45'); for (let i = 0; i < 9; i++) leaf(g, 0, top, 1.3 + r() * 0.4, PI * (0.1 + 0.8 * i / 8), 0.2);
    g.fillStyle = ink('#f3ead2'); for (const [x, y] of [[-0.6, top + 1.1], [0.55, top + 1.2], [0, top + 1.45]]) for (let k = 0; k < 5; k++) leaf(g, x, y, 0.34, k * 2 * PI / 5, 0.42);
    g.fillStyle = ink('#e0b84a', 'print'); for (const [x, y] of [[-0.6, top + 1.1], [0.55, top + 1.2], [0, top + 1.45]]) D.ell(g, x, y, 0.09, 0.09);
    g.fillStyle = ink('#4a4a3a', 'print'); for (let i = 0; i < 46; i++) { const y = 0.25 + r() * (top - 0.4), x = (r() - 0.5) * 0.9 * (1 - y / top * 0.5); D.ell(g, x, y, 0.045, 0.045); }   // épines par trois
    g.fillStyle = ink('#b9bea6', 'print'); D.ell(g, -0.3, top * 0.3, 0.16, top * 0.2);
  }, { w: 3.6, h: h * 1.0, name: 'pachypodium', base: '#3f6a3a' });
}

/** Arbre-pieuvre (croisé) : tiges grises ondulantes, rangées de petites feuilles et d'épines. */
export function didierea(seed, { h = 8 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    const stems = [[-1.3, 0.75, -0.25], [-0.55, 0.95, 0.15], [0.3, 1.0, -0.1], [1.1, 0.8, 0.3]];
    g.fillStyle = ink('#9a9878'); D.ell(g, 0, 0.3, 1.0, 0.45);
    stems.forEach(([x, k, bend]) => { g.fillStyle = ink(P2.shade('#a2a07e', (r() - 0.5) * 0.12)); limb(g, x * 0.35, 0.2, x + bend * 2, h * k * 0.5, x * 1.2 - bend, h * k, 0.55, 0.3, 14); });
    g.fillStyle = ink(C.spiny);
    stems.forEach(([x, k, bend]) => { for (let t = 0.25; t < 0.98; t += 0.09) { const [px, py] = P2.limbPoint(x * 0.35, 0.2, x + bend * 2, h * k * 0.5, x * 1.2 - bend, h * k, t); leaf(g, px - 0.08, py, 0.46, PI * 0.85, 0.35); leaf(g, px + 0.08, py, 0.46, PI * 0.15, 0.35); } });
    g.fillStyle = ink('#4a4632', 'print');
    stems.forEach(([x, k, bend]) => { for (let t = 0.2; t < 0.98; t += 0.05) { const [px, py] = P2.limbPoint(x * 0.35, 0.2, x + bend * 2, h * k * 0.5, x * 1.2 - bend, h * k, t); D.ell(g, px + (r() - 0.5) * 0.3, py, 0.04, 0.09); } });
    g.fillStyle = ink(C.spinyL, 'print'); stems.forEach(([x, k, bend]) => { const [px, py] = P2.limbPoint(x * 0.35, 0.2, x + bend * 2, h * k * 0.5, x * 1.2 - bend, h * k, 0.97); D.ell(g, px, py, 0.18, 0.12); });
  }, { w: 6.2, h: h * 1.05, name: 'didierea', base: '#6a744a' });
}

/** Aloès : rosette de feuilles charnues dentées, hampe de fleurs corail (accent du Sud). */
export function aloe(seed, { h = 4.2, tall = false } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), base = tall ? h * 0.45 : 0;
    if (tall) { g.fillStyle = ink('#6e5a44'); D.rect(g, -0.22, 0, 0.44, base + 0.3, 0.1); g.fillStyle = ink('#5e4c3a', 'print'); for (let y = 0.2; y < base; y += 0.22) D.rect(g, -0.22, y, 0.44, 0.05); }
    g.fillStyle = ink(C.ochre); limb(g, 0.15, base + 0.4, 0.5, base + h * 0.5, 0.6, base + h * 0.75, 0.1, 0.07, 8); limb(g, -0.1, base + 0.4, -0.5, base + h * 0.45, -0.7, base + h * 0.62, 0.1, 0.07, 8);
    g.fillStyle = ink(C.coral); for (const [x, y] of [[0.6, base + h * 0.75], [-0.7, base + h * 0.62]]) for (let k = 0; k < 7; k++) leaf(g, x + (r() - 0.5) * 0.1, y - k * 0.13, 0.32, -PI / 2 + (k % 2 ? 0.5 : -0.5), 0.3);
    for (let i = 0; i < 9; i++) { const a = PI * (0.08 + 0.84 * i / 8); g.fillStyle = ink(i % 2 ? C.aloe : P2.shade(C.aloe, -0.14)); leaf(g, 0, base + 0.05, h * 0.36 * (0.75 + 0.25 * Math.sin(a)), a, 0.2); }
    g.fillStyle = ink('#d9e0b4', 'print');
    for (let i = 0; i < 9; i++) { const a = PI * (0.08 + 0.84 * i / 8), L = h * 0.36 * (0.75 + 0.25 * Math.sin(a)); for (let t = 0.3; t < 0.9; t += 0.2) D.ell(g, Math.cos(a) * L * t, base + Math.sin(a) * L * t, 0.05, 0.05); }
  }, { w: h * 0.95, h: tall ? h * 1.25 : h * 0.95, name: 'aloe', base: '#56745a' });
}

/** Euphorbe-candélabre : touffe de tiges cylindriques gris-vert avec des bourgeons orange. */
export function euphorbia(seed, { h = 3.6 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink('#7c9268');
    for (const [x, k, b] of [[-0.9, 0.7, -0.3], [-0.35, 0.95, 0.1], [0.25, 1, -0.1], [0.85, 0.75, 0.3]]) limb(g, x * 0.4, 0, x + b, h * k * 0.5, x + b * 0.5, h * k, 0.4, 0.3, 10);
    g.fillStyle = ink('#97ac7c', 'print'); for (const [x, k, b] of [[-0.9, 0.7, -0.3], [-0.35, 0.95, 0.1], [0.25, 1, -0.1], [0.85, 0.75, 0.3]]) limb(g, x * 0.4 - 0.08, 0.1, x + b - 0.08, h * k * 0.5, x + b * 0.5 - 0.08, h * k - 0.1, 0.08, 0.06, 10);
    g.fillStyle = ink(C.coral); for (const [x, k, b] of [[-0.9, 0.7, -0.3], [0.25, 1, -0.1], [0.85, 0.75, 0.3]]) D.ell(g, x + b * 0.5, h * k + 0.1, 0.16, 0.12);
    g.fillStyle = ink('#5c6e4c', 'print'); for (let i = 0; i < 18; i++) D.ell(g, (r() - 0.5) * 2.2, r() * h * 0.85, 0.03, 0.06);
  }, { w: 3.2, h: h * 1.08, name: 'euphorbe', base: '#5c6e4c' });
}

/** Kily (tamarinier sacré du Sud) : large couronne sombre en dôme. Croisé, remplissage Sud/Ouest. */
export function kily(seed, { h = 7.5 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), w = h * 1.05, cy = h * 0.62;
    g.fillStyle = ink('#5d4634'); limb(g, 0, 0, -0.2, h * 0.3, 0.1, h * 0.55, 0.7, 0.4); limb(g, 0, h * 0.35, 0.8, h * 0.45, 1.3, h * 0.58, 0.3, 0.15);
    g.fillStyle = ink('#4b6b3e'); for (let i = 0; i < 7; i++) { const a = (i / 6) * PI; D.ell(g, Math.cos(a) * w * 0.33, cy + Math.sin(a) * h * 0.14, w * 0.19, h * 0.13); }
    g.fillStyle = ink('#5f7f45'); for (let i = 0; i < 10; i++) { const a = 0.2 + r() * (PI - 0.4); leaf(g, Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.1, w * 0.13, a + (r() - 0.5) * 0.6, 0.3); }
    g.fillStyle = ink('#9a6a3a', 'print'); for (let i = 0; i < 9; i++) D.rect(g, (r() - 0.5) * w * 0.6, cy - h * 0.08 + r() * h * 0.1, 0.1, 0.4, 0.05);   // gousses
  }, { w: h * 1.12, h: h * 0.95, name: 'kily', base: '#34502f' });
}

/** Buisson de la forêt humide : monticule lobé, feuilles en deux tons, quelques fleurs (impatiens rouges ou crème). */
export function rainBush(seed, { w = 4.5, flowers = '#c8452d' } = {}) {
  const rr = P2.rng(seed), out = P2.roughen(P2.shape.mound(rr, { w, h: w * 0.5, lobes: 7, depth: 0.2 }), rr);
  return [out, (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.green, 0.08), P2.shade(C.greenD, -0.05), 0.5);
    P.layer((g) => { const r = P2.rng(seed + 3); for (let i = 0; i < 16; i++) { g.fillStyle = i % 3 ? C.greenB : '#76a05c'; leaf(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.8, box.w * 0.15, PI * (0.2 + r() * 0.6), 0.34); } }, C.greenB);
    if (flowers) P.layer((g) => { const r = P2.rng(seed + 9); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? flowers : C.cream; const x = box.x0 + box.w * (0.15 + r() * 0.7), y = box.y0 + box.h * (0.25 + r() * 0.5); for (let k = 0; k < 5; k++) leaf(g, x, y, box.w * 0.035, k * 2 * PI / 5, 0.45); } }, flowers);
    P.innerShade('#1f3020', { alpha: 0.35, blurPx: 8 });
  }];
}

/** Touffe de fougères basses (sous-bois de l'Est). */
export function fernTuft(seed, { w = 3.2 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink(P2.shade(C.fern, -0.2)); D.ell(g, 0, 0, 0.4, 0.15);
    for (let i = 0; i < 9; i++) { const a = PI * (0.12 + 0.76 * i / 8); g.fillStyle = ink(i % 2 ? C.fern : '#7aa060'); leaf(g, (r() - 0.5) * 0.4, 0, w * 0.45 * (0.7 + 0.3 * Math.sin(a)), a, 0.2); }
    g.fillStyle = ink('#3f5f38', 'print'); for (let i = 0; i < 9; i++) { const a = PI * (0.12 + 0.76 * i / 8), L = w * 0.4 * (0.7 + 0.3 * Math.sin(a)); limb(g, 0, 0, Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.5, Math.cos(a) * L * 0.9, Math.sin(a) * L * 0.9, 0.05, 0.02, 6); }
  }, { w: w * 1.0, h: w * 0.5, name: 'fougere basse', base: '#45683e' });
}

/** Touffe d'herbes sèches (Ouest et Sud) en ocre et paille. */
export function dryGrass(seed, { w = 2.8, col = C.grass } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink(P2.shade(col, -0.25)); D.ell(g, 0, 0, 0.45, 0.16);
    for (let i = 0; i < 11; i++) { const a = PI * (0.18 + 0.64 * i / 10) + (r() - 0.5) * 0.1; g.fillStyle = ink(i % 3 === 0 ? P2.shade(col, -0.2) : i % 3 === 1 ? col : P2.shade(col, 0.15)); leaf(g, (r() - 0.5) * 0.5, 0, w * (0.35 + r() * 0.15), a, 0.14); }
  }, { w: w * 1.05, h: w * 0.55, name: 'herbes seches', base: '#8a6a34' });
}

/** Rocher de latérite ou de calcaire : bloc trapu, facette ombrée, veines. */
export function rock(seed, { w = 3.2, col = C.laterite } = {}) {
  const rr = P2.rng(seed), out = P2.roughen(P2.shape.mound(rr, { w, h: w * 0.55, lobes: 3, depth: 0.12 }), rr);
  return [out, (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.12), 0.5); P.felt(0.5);
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.22); g.beginPath(); g.moveTo(box.x0 + box.w * 0.55, box.y0); g.lineTo(box.x1, box.y0); g.lineTo(box.x1, box.y1); g.lineTo(box.x0 + box.w * 0.62, box.y1); g.closePath(); g.fill(); }, P2.shade(col, -0.22), { lip: 0.7 });
    P.marks('tick', { color: P2.shade(col, -0.4), alpha: 0.35, size: 0.06, angle: 0.4 });
    P.marks('dot', { color: P2.shade(col, 0.35), alpha: 0.35, size: 0.025, density: 0.5 });
  }];
}

/** Termitière de latérite rouge : cheminées trapues aux sommets arrondis. */
export function termite(seed, { h = 3.2 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink(C.laterite); limb(g, 0, 0, 0.05, h * 0.5, 0.1, h, 1.4, 0.55, 12);
    g.fillStyle = ink(P2.shade(C.laterite, 0.08)); limb(g, -0.7, 0, -0.75, h * 0.35, -0.65, h * 0.62, 0.9, 0.42, 10); limb(g, 0.75, 0, 0.8, h * 0.25, 0.75, h * 0.48, 0.8, 0.38, 10);
    g.fillStyle = ink(C.lateriteD, 'print'); for (let i = 0; i < 14; i++) D.ell(g, (r() - 0.5) * 1.8, r() * h * 0.85, 0.12, 0.05);
    g.fillStyle = ink('#d98e62', 'print'); D.rect(g, -0.25, 0.3, 0.16, h * 0.6, 0.08);
  }, { w: 3.0, h: h * 1.08, name: 'termitiere', base: '#8f4a2e' });
}

/** Aiguille de tsingy : un massif de lames calcaires, tons gris avec cannelures verticales et touffes vertes au pied. */
export function tsingyBlade(seed, { w = 6, h = 7, tone = 0, peaks = 4 } = {}) {
  const r = P2.rng(seed), pts = [[w / 2, 0]];
  for (let i = 0; i < peaks; i++) {
    const x0 = w / 2 - (i / peaks) * w, x1 = w / 2 - ((i + 1) / peaks) * w, ph = h * (0.55 + r() * 0.45), xm = (x0 + x1) / 2 + (r() - 0.5) * w / peaks * 0.3;
    pts.push([x0 - w / peaks * 0.12, h * (0.2 + r() * 0.15)], [xm + w / peaks * 0.12, ph * 0.92], [xm, ph], [xm - w / peaks * 0.08, ph * 0.9], [x1 + w / peaks * 0.12, h * (0.2 + r() * 0.15)]);
  }
  pts.push([-w / 2, 0]);
  const col = P2.shade(C.lime, tone);
  return [P2.roughen(pts, r, { amp: 0.012 }), (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.14), 0.4); P.felt(0.5);
    P.layer((g) => { const q = P2.rng(seed + 5); for (let i = 0; i < 9; i++) { g.fillStyle = P2.shade(col, -0.2); const x = box.x0 + box.w * (0.05 + i / 9), wd = box.w * 0.035; g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x + wd, box.y0); g.lineTo(x + wd * 0.4, box.y0 + box.h * (0.45 + q() * 0.4)); g.closePath(); g.fill(); } }, P2.shade(col, -0.2), { lip: 0.8 });
    P.marks('hatch', { color: P2.shade(col, -0.35), alpha: 0.3, size: 0.06, angle: PI / 2 - 0.05 });
    P.layer((g) => { const q = P2.rng(seed + 7); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#6f8a4e' : '#88994f'; const x = box.x0 + box.w * (0.1 + q() * 0.8); D.ell(g, x, box.y0 + 0.15, box.w * 0.06, 0.35); } }, '#6f8a4e');
    P.innerShade(P2.shade(col, -0.55), { alpha: 0.35, blurPx: 10 });
  }];
}

// ---------------------------------------------------------------------------------------------------------------
// FAUNE (cartes plates face à l'objectif ; chacune sur un support qui la relie au sol : tronc, souche, rocher)
// ---------------------------------------------------------------------------------------------------------------

/** Indri agrippé à un tronc : pelage noir et crème, oreilles rondes, yeux jaune-vert. */
export function indri() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); limb(g, 0.4, 0, 0.55, 2.4, 0.45, 4.9, 0.85, 0.7, 12);
    g.fillStyle = ink('#557a45'); leaf(g, 0.6, 4.7, 1.1, 0.4, 0.3); leaf(g, 0.3, 4.4, 1.0, 2.5, 0.3);
    g.fillStyle = ink('#e6d8bb'); limb(g, -0.4, 1.9, -0.1, 1.5, 0.3, 1.3, 0.34, 0.24); limb(g, -0.45, 2.1, -0.75, 1.3, -0.3, 0.95, 0.4, 0.24);   // jambes crème
    g.fillStyle = ink('#2b2622'); D.ell(g, -0.35, 2.7, 0.55, 0.9);                                                                         // dos noir
    g.fillStyle = ink('#e6d8bb'); D.ell(g, -0.2, 2.45, 0.32, 0.5);                                                                           // ventre crème
    g.fillStyle = ink('#2b2622'); limb(g, -0.15, 3.15, 0.2, 3.35, 0.45, 3.5, 0.3, 0.2); limb(g, -0.15, 2.9, 0.15, 2.85, 0.4, 2.95, 0.28, 0.18); // bras
    g.fillStyle = ink('#2b2622'); D.ell(g, -0.45, 3.75, 0.42, 0.4); D.ell(g, -0.78, 4.08, 0.17, 0.15); D.ell(g, -0.12, 4.08, 0.17, 0.15);       // tête, oreilles
    g.fillStyle = ink('#b8aa92'); D.ell(g, -0.47, 3.68, 0.26, 0.24);                                                                         // masque gris
    g.fillStyle = ink('#2b2622'); D.ell(g, -0.47, 3.5, 0.13, 0.13);                                                                          // museau
    g.fillStyle = ink('#d8c84a', 'print'); D.ell(g, -0.58, 3.74, 0.07, 0.07); D.ell(g, -0.36, 3.74, 0.07, 0.07);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -0.58, 3.74, 0.03, 0.03); D.ell(g, -0.36, 3.74, 0.03, 0.03);
    g.fillStyle = ink('#4a3426', 'print'); for (let y = 0.4; y < 4.5; y += 0.5) D.rect(g, 0.25 + (y % 1) * 0.2, y, 0.05, 0.3);
  }, { w: 2.4, h: 5.3, name: 'indri', base: '#4a3426' });
}

/** Caméléon de Parson sur une branche : corps turquoise, lèvres jaunes, casque, queue enroulée, œil en tourelle. */
export function chameleon() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); limb(g, -1.1, 0, -1.2, 1.0, -0.95, 1.9, 0.32, 0.22, 10); limb(g, -1.4, 1.7, 0.2, 2.1, 1.7, 1.85, 0.24, 0.14, 12);
    g.fillStyle = ink('#557a45'); leaf(g, 1.6, 1.85, 0.7, 0.5, 0.35); leaf(g, -1.35, 1.75, 0.6, 2.6, 0.35);
    g.fillStyle = ink('#3f8a6a'); limb(g, -0.55, 2.25, -1.05, 2.25, -1.0, 1.75, 0.3, 0.16, 10); D.ell(g, -0.88, 1.6, 0.2, 0.2);   // queue
    g.fillStyle = ink('#3f8a6a'); for (const [x0, x1] of [[-0.3, -0.45], [0.55, 0.7]]) limb(g, x0, 2.2, x0, 2.0, x1, 2.0, 0.16, 0.1, 6);   // pattes
    g.fillStyle = ink('#4c9f7c'); D.ell(g, 0.15, 2.48, 0.78, 0.42);                                                                 // corps
    g.fillStyle = ink('#3f8a6a'); D.poly(g, [[0.75, 2.45], [1.35, 2.55], [1.2, 2.95], [0.8, 3.0]]);                                    // tête et casque
    g.fillStyle = ink('#e8a23a'); D.poly(g, [[0.85, 2.42], [1.4, 2.5], [1.35, 2.6], [0.85, 2.55]]);                                     // lèvres jaunes
    g.fillStyle = ink('#7cc29a'); D.ell(g, 1.02, 2.72, 0.17, 0.17);                                                                 // œil
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, 1.05, 2.73, 0.06, 0.06);
    g.fillStyle = ink('#8fd0a8', 'print'); for (const x of [-0.35, 0.05, 0.45]) D.rect(g, x, 2.22, 0.1, 0.5, 0.05);                       // bandes
    g.fillStyle = ink('#2f6f56', 'print'); for (let i = 0; i < 7; i++) D.ell(g, -0.5 + i * 0.18, 2.86 - Math.abs(i - 3) * 0.03, 0.05, 0.05); // crête
  }, { w: 3.6, h: 3.2, name: 'cameleon', base: '#3f5a3a' });
}

/** Aye-aye sur une souche : pelage sombre ébouriffé, grandes oreilles, yeux d'ambre, long doigt, queue en panache. */
export function ayeaye() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); D.rect(g, -0.65, 0, 1.3, 1.6, 0.2);
    g.fillStyle = ink('#4a3426', 'print'); D.ell(g, 0.2, 0.9, 0.16, 0.22);
    g.fillStyle = ink('#3a322c'); leaf(g, 0.45, 1.75, 1.6, -0.3, 0.32);                                   // queue en panache
    g.fillStyle = ink('#4a4038'); D.ell(g, -0.05, 2.05, 0.6, 0.55);                                        // corps
    g.fillStyle = ink('#2c241f'); D.ell(g, -0.62, 3.05, 0.26, 0.42, 0.5); D.ell(g, 0.42, 3.05, 0.26, 0.42, -0.5);   // oreilles
    g.fillStyle = ink('#6a5a4c', 'print'); D.ell(g, -0.6, 3.05, 0.12, 0.28, 0.5); D.ell(g, 0.4, 3.05, 0.12, 0.28, -0.5);
    g.fillStyle = ink('#bfae96'); D.ell(g, -0.1, 2.65, 0.42, 0.36);                                          // visage pâle
    g.fillStyle = ink('#e8b84a', 'print'); D.ell(g, -0.27, 2.72, 0.12, 0.12); D.ell(g, 0.07, 2.72, 0.12, 0.12);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -0.27, 2.72, 0.05, 0.06); D.ell(g, 0.07, 2.72, 0.05, 0.06); D.ell(g, -0.1, 2.45, 0.07, 0.05);
    g.fillStyle = ink('#3a322c'); limb(g, -0.4, 1.9, -0.75, 1.75, -0.85, 1.55, 0.16, 0.1, 6);             // bras
    g.fillStyle = ink('#2c241f'); limb(g, -0.85, 1.55, -0.95, 1.4, -1.0, 1.15, 0.05, 0.035, 6);              // le long doigt
    g.fillStyle = ink('#8d8070', 'print'); for (let i = 0; i < 10; i++) D.rect(g, -0.5 + i * 0.1, 1.7 + (i % 3) * 0.12, 0.03, 0.35);   // poils
  }, { w: 2.6, h: 3.6, name: 'aye-aye', base: '#3a322c' });
}

/** Propithèque de Decken agrippé à une aiguille de calcaire : pelage blanc, visage noir, longue queue. */
export function sifaka() {
  return piece((g, ink) => {
    g.fillStyle = ink(C.limeL); D.poly(g, [[-0.4, 0], [1.6, 0], [1.25, 3.4], [0.95, 5.3], [0.6, 3.2]]);
    g.fillStyle = ink(P2.shade(C.lime, -0.2), 'print'); D.poly(g, [[0.9, 0.2], [1.5, 0.2], [1.1, 3.0]]);
    g.fillStyle = ink('#e8dfcb'); limb(g, -0.1, 2.0, -0.5, 1.2, -0.55, 0.3, 0.16, 0.08, 10);               // queue
    g.fillStyle = ink('#efe6d4'); D.ell(g, 0.05, 2.65, 0.45, 0.75);                                       // corps
    g.fillStyle = ink('#efe6d4'); limb(g, 0.25, 3.1, 0.6, 3.3, 0.85, 3.45, 0.26, 0.18); limb(g, 0.15, 2.1, 0.55, 2.0, 0.8, 2.25, 0.3, 0.2);
    g.fillStyle = ink('#e0d5bd'); D.ell(g, 0.0, 3.55, 0.36, 0.34);                                           // tête
    g.fillStyle = ink('#2b2622'); D.ell(g, -0.07, 3.48, 0.22, 0.24);                                         // visage noir
    g.fillStyle = ink('#e8a23a', 'print'); D.ell(g, -0.15, 3.55, 0.05, 0.05); D.ell(g, 0.03, 3.55, 0.05, 0.05);
    g.fillStyle = ink('#c9bba0', 'print'); for (let i = 0; i < 6; i++) D.rect(g, -0.3 + i * 0.1, 2.15, 0.03, 0.4);
    g.fillStyle = ink('#88994f'); D.ell(g, 1.3, 0.25, 0.4, 0.3); D.ell(g, -0.2, 0.2, 0.35, 0.25);
  }, { w: 2.6, h: 5.5, name: 'propitheque', base: '#8f8a80' });
}

/** Zébu : bosse, fanon, cornes en lyre ; robe crème-gris ou rouge-brun. Tourné vers la gauche. */
export function zebu(seed, { coat = '#e2d5bd' } = {}) {
  return piece((g, ink) => {
    const dark = P2.shade(coat, -0.25);
    g.fillStyle = ink(dark); for (const x of [-0.95, 0.85]) D.rect(g, x - 0.13, 0, 0.26, 1.05, 0.08);         // pattes arrière-plan
    g.fillStyle = ink(dark); limb(g, 1.25, 1.65, 1.5, 1.3, 1.45, 0.75, 0.1, 0.06, 8); D.ell(g, 1.45, 0.72, 0.09, 0.15);   // queue
    g.fillStyle = ink(coat); D.ell(g, 0.1, 1.45, 1.25, 0.58);                                                 // corps
    g.fillStyle = ink(coat); for (const x of [-0.75, 1.0]) D.rect(g, x - 0.14, 0, 0.28, 1.2, 0.08);
    g.fillStyle = ink(P2.shade(coat, -0.12)); D.ell(g, -0.7, 2.0, 0.4, 0.32);                                 // bosse
    g.fillStyle = ink(P2.shade(coat, 0.06)); D.poly(g, [[-1.0, 1.8], [-1.6, 1.85], [-1.95, 1.3], [-1.75, 1.1], [-1.05, 1.25]]);   // tête et cou
    g.fillStyle = ink(P2.shade(coat, -0.08)); D.poly(g, [[-1.15, 1.25], [-0.85, 0.85], [-0.6, 1.15]]);           // fanon
    g.fillStyle = ink('#efe2c4'); limb(g, -1.55, 1.85, -1.85, 2.3, -1.6, 2.55, 0.12, 0.05, 8); limb(g, -1.4, 1.85, -1.15, 2.3, -1.35, 2.55, 0.12, 0.05, 8);   // cornes
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -1.55, 1.6, 0.05, 0.05); D.ell(g, -1.88, 1.2, 0.08, 0.06);
    g.fillStyle = ink('#3a2a1e', 'print'); for (const x of [-0.75, 1.0, -0.95, 0.85]) D.rect(g, x - 0.13, 0, 0.26, 0.12, 0.04);   // sabots
    g.fillStyle = ink(P2.shade(coat, 0.15), 'print'); D.ell(g, 0.0, 1.65, 0.8, 0.2);
  }, { w: 4.2, h: 2.75, name: 'zebu', base: '#6a5a48' });
}

/** Charrette malgache : caisse de bois, grandes roues à rayons, timon. */
export function cart() {
  return piece((g, ink) => {
    g.fillStyle = ink('#8a5a36'); D.rect(g, -2.6, 0.9, 1.6, 0.14); D.rect(g, -1.1, 0.9, 2.6, 1.2, 0.08);
    g.fillStyle = ink('#a8703f'); D.rect(g, -1.0, 1.05, 2.4, 0.9, 0.06);
    g.fillStyle = ink('#c9a253'); D.ell(g, 0.2, 2.15, 1.2, 0.35);                                             // chargement de paille
    g.fillStyle = ink('#5a3a24'); D.ell(g, 0.2, 0.75, 0.75, 0.75);
    g.fillStyle = ink('#8a5a36', 'print'); D.ell(g, 0.2, 0.75, 0.55, 0.55);
    g.fillStyle = ink('#5a3a24', 'print'); for (let k = 0; k < 6; k++) { const a = k * PI / 3; limb(g, 0.2, 0.75, 0.2 + Math.cos(a) * 0.3, 0.75 + Math.sin(a) * 0.3, 0.2 + Math.cos(a) * 0.55, 0.75 + Math.sin(a) * 0.55, 0.06, 0.06, 4); } D.ell(g, 0.2, 0.75, 0.12, 0.12);
    g.fillStyle = ink('#7a4e30', 'print'); for (let x = -0.9; x < 1.4; x += 0.35) D.rect(g, x, 1.05, 0.04, 0.9);
  }, { w: 5.4, h: 2.7, name: 'charrette', base: '#5a3a24' });
}

/** Fosa : corps long et souple brun-roux, petite tête ronde, très longue queue. Sur un tronc couché. */
export function fossa() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); D.rect(g, -1.9, 0, 3.8, 0.7, 0.3);
    g.fillStyle = ink('#4a3426', 'print'); D.ell(g, 1.6, 0.35, 0.18, 0.25); for (let x = -1.6; x < 1.4; x += 0.45) D.rect(g, x, 0.25, 0.3, 0.04);
    g.fillStyle = ink('#8a4f2c'); limb(g, 1.0, 1.3, 1.9, 1.5, 2.3, 2.2, 0.26, 0.14, 12);                         // queue relevée
    g.fillStyle = ink('#9a5a32'); for (const x of [-0.9, 0.7]) D.rect(g, x - 0.11, 0.6, 0.22, 0.75, 0.08);
    g.fillStyle = ink('#a8683a'); D.ell(g, -0.1, 1.38, 1.15, 0.36);                                          // corps
    g.fillStyle = ink('#a8683a'); for (const x of [-0.6, 0.95]) D.rect(g, x - 0.11, 0.62, 0.22, 0.8, 0.08);
    g.fillStyle = ink('#a8683a'); D.ell(g, -1.35, 1.6, 0.36, 0.3); D.ell(g, -1.4, 1.92, 0.12, 0.12); D.ell(g, -1.12, 1.9, 0.12, 0.12);   // tête et oreilles
    g.fillStyle = ink('#c99566'); D.ell(g, -1.55, 1.52, 0.2, 0.14); D.ell(g, -0.2, 1.2, 0.8, 0.14);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -1.42, 1.66, 0.05, 0.05); D.ell(g, -1.72, 1.52, 0.06, 0.05);
  }, { w: 4.8, h: 2.6, name: 'fosa', base: '#6b4c38' });
}

/** Maki catta : corps gris, masque noir et blanc, queue annelée dressée en point d'interrogation. */
export function catta(seed, { flip = false } = {}) {
  return piece((g, ink) => {
    const s = flip ? -1 : 1;
    const tail = [[0.55 * s, 1.0], [1.3 * s, 1.6], [1.3 * s, 2.7], [0.8 * s, 3.2]];
    g.fillStyle = ink('#efe5d2'); limb(g, tail[0][0], tail[0][1], tail[1][0] + 0.3 * s, tail[1][1], tail[2][0], tail[2][1], 0.3, 0.26, 14); limb(g, tail[2][0], tail[2][1], 1.2 * s, 3.1, tail[3][0], tail[3][1], 0.26, 0.22, 8);
    g.fillStyle = ink('#2b2622', 'print');                                                                     // anneaux
    for (let t = 0.08; t < 1; t += 0.14) { const [x, y] = P2.limbPoint(tail[0][0], tail[0][1], tail[1][0] + 0.3 * s, tail[1][1], tail[2][0], tail[2][1], t); D.ell(g, x, y, 0.17, 0.09); }
    D.ell(g, 0.85 * s, 3.18, 0.15, 0.14);
    g.fillStyle = ink('#8d867c'); for (const x of [-0.45, 0.35]) D.rect(g, x * s - 0.1, 0, 0.2, 0.75, 0.08);
    g.fillStyle = ink('#9d968c'); D.ell(g, 0, 1.0, 0.75, 0.45);                                                // corps
    g.fillStyle = ink('#a88a6a'); D.ell(g, 0.1 * s, 1.15, 0.5, 0.22);                                          // dos brun
    g.fillStyle = ink('#efe5d2'); D.ell(g, -0.15 * s, 0.85, 0.45, 0.22);                                       // ventre
    g.fillStyle = ink('#9d968c'); for (const x of [-0.55, 0.2]) D.rect(g, x * s - 0.1, 0, 0.2, 0.85, 0.08);
    g.fillStyle = ink('#efe5d2'); D.ell(g, -0.75 * s, 1.45, 0.38, 0.33);                                       // tête
    g.fillStyle = ink('#8d867c'); D.ell(g, -0.95 * s, 1.75, 0.12, 0.13); D.ell(g, -0.55 * s, 1.75, 0.12, 0.13);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -0.85 * s, 1.47, 0.11, 0.1); D.ell(g, -0.6 * s, 1.47, 0.11, 0.1); D.ell(g, -1.08 * s, 1.32, 0.08, 0.07);
    g.fillStyle = ink('#e8a23a', 'print'); D.ell(g, -0.85 * s, 1.47, 0.045, 0.045); D.ell(g, -0.6 * s, 1.47, 0.045, 0.045);
  }, { w: 3.6, h: 3.5, name: 'maki catta', base: '#5a544c' });
}

/** Tortue radiée : carapace bombée sombre à étoiles jaunes, tête et pattes beiges. */
export function tortoise() {
  return piece((g, ink) => {
    g.fillStyle = ink('#c9a46a'); D.rect(g, -0.85, 0, 0.3, 0.35, 0.1); D.rect(g, 0.55, 0, 0.3, 0.35, 0.1); D.ell(g, -1.15, 0.45, 0.32, 0.22);
    g.fillStyle = ink('#3a2a1e'); D.poly(g, Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * PI; return [Math.cos(a) * 1.05, 0.22 + Math.sin(a) * 0.95]; }));
    g.fillStyle = ink('#e2b84a', 'print');
    const scutes = [[0, 0.85], [-0.55, 0.62], [0.55, 0.62], [-0.75, 0.3], [0.75, 0.3], [0, 0.45]];
    for (const [x, y] of scutes) { D.ell(g, x, y, 0.1, 0.1); for (let k = 0; k < 6; k++) { const a = k * PI / 3; limb(g, x, y, x + Math.cos(a) * 0.12, y + Math.sin(a) * 0.12, x + Math.cos(a) * 0.24, y + Math.sin(a) * 0.22, 0.05, 0.03, 4); } }
    g.fillStyle = ink('#6a4a2a', 'print'); D.rect(g, -1.0, 0.25, 2.0, 0.06);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -1.3, 0.5, 0.04, 0.04);
  }, { w: 2.9, h: 1.3, name: 'tortue', base: '#3a2a1e' });
}

// ---------------------------------------------------------------------------------------------------------------
// LES CACHÉS (camouflés dans le décor) ET LES NOCTURNES (ils ne se lèvent qu'à la nuit)
// ---------------------------------------------------------------------------------------------------------------

/** Gecko à queue feuille, plaqué contre une branche morte : il a la couleur et la forme d'une feuille sèche. */
export function uroplatus() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); limb(g, 0.1, 0, 0.05, 1.0, 0.2, 2.0, 0.22, 0.14, 8);                      // la branche morte
    g.fillStyle = ink('#8a5a36'); leaf(g, 0.2, 1.7, 0.9, 0.5, 0.42); leaf(g, 0.0, 0.6, 0.8, 2.7, 0.42);       // feuilles sèches
    g.fillStyle = ink('#a36a3e'); leaf(g, -0.15, 0.75, 0.85, -2.2, 0.5);                                     // la queue-feuille
    g.fillStyle = ink('#9a6440'); D.ell(g, 0.05, 1.25, 0.2, 0.48);                                            // corps
    g.fillStyle = ink('#9a6440'); for (const [x, y, a] of [[-0.18, 1.5, 2.6], [0.28, 1.5, 0.5], [-0.18, 0.95, 3.6], [0.28, 0.95, -0.5]]) leaf(g, x, y, 0.32, a, 0.3);
    g.fillStyle = ink('#a36a3e'); D.poly(g, [[-0.2, 1.65], [0.3, 1.65], [0.18, 2.05], [-0.08, 2.05]]);       // tête
    g.fillStyle = ink('#7a4a2c', 'print'); D.poly(g, [[-0.2, 1.95], [-0.32, 2.2], [-0.05, 2.02]]); D.poly(g, [[0.3, 1.95], [0.42, 2.2], [0.17, 2.02]]); // « cornes »
    g.fillStyle = ink('#d8a25a', 'print'); D.ell(g, -0.06, 1.88, 0.07, 0.07); D.ell(g, 0.16, 1.88, 0.07, 0.07);
    g.fillStyle = ink('#3a2418', 'print'); D.rect(g, -0.07, 1.84, 0.02, 0.08); D.rect(g, 0.15, 1.84, 0.02, 0.08);
    g.strokeStyle = ink('#6e4428', 'print'); g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.15, 0.75); g.lineTo(-0.7, 0.2); g.stroke();   // nervure
  }, { w: 2.2, h: 2.3, name: 'uroplatus', base: '#6b4c38' });
}

/** Caméléon nain armé des Tsingy : brun-gris épineux, posé sur un bloc de calcaire. */
export function brookesia() {
  return piece((g, ink) => {
    g.fillStyle = ink(C.limeD); D.poly(g, [[-1.1, 0], [1.1, 0], [0.95, 0.75], [0.2, 0.95], [-0.7, 0.85]]);   // le calcaire
    g.fillStyle = ink(C.lime); D.poly(g, [[-0.9, 0.2], [0.7, 0.15], [0.6, 0.7], [-0.6, 0.72]]);
    g.fillStyle = ink('#7f7468'); limb(g, -0.45, 1.05, -0.8, 1.1, -0.78, 0.85, 0.12, 0.06, 6); D.ell(g, -0.72, 0.85, 0.07, 0.07);   // queue
    g.fillStyle = ink('#7f7468'); for (const x of [-0.3, 0.35]) limb(g, x, 1.0, x - 0.05, 0.9, x + 0.05, 0.82, 0.07, 0.05, 4);
    g.fillStyle = ink('#8d8174'); D.ell(g, 0.0, 1.12, 0.48, 0.24);                                          // corps
    g.fillStyle = ink('#8d8174'); D.poly(g, [[0.4, 1.05], [0.78, 1.12], [0.66, 1.38], [0.38, 1.32]]);         // tête
    g.fillStyle = ink('#6a6056', 'print'); for (let i = 0; i < 7; i++) D.poly(g, [[-0.42 + i * 0.12, 1.28], [-0.37 + i * 0.12, 1.44], [-0.32 + i * 0.12, 1.28]]);   // épines
    g.fillStyle = ink('#c9b28a', 'print'); D.ell(g, 0.6, 1.22, 0.07, 0.07);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, 0.61, 1.22, 0.03, 0.03);
    g.fillStyle = ink('#9a9286', 'print'); for (let i = 0; i < 6; i++) D.ell(g, -0.6 + i * 0.25, 0.4 + (i % 2) * 0.2, 0.06, 0.04);
  }, { w: 2.4, h: 1.6, name: 'brookesia', base: C.limeD });
}

/** Serpent-feuille : fin comme une brindille, pendu à une tige, le museau terminé en feuille. */
export function langaha() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); limb(g, -0.15, 0, -0.1, 1.6, 0.05, 3.2, 0.12, 0.07, 10);                   // la tige
    g.fillStyle = ink('#8a5a36'); limb(g, 0.0, 2.7, 0.45, 2.9, 0.7, 3.25, 0.06, 0.04, 6); leaf(g, 0.7, 3.25, 0.5, 0.9, 0.42);   // rameau et feuille
    g.fillStyle = ink('#7a5236');
    limb(g, -0.08, 2.9, 0.35, 2.5, 0.25, 1.9, 0.07, 0.07, 10);                                                // le corps enroulé puis pendant
    limb(g, 0.25, 1.9, 0.15, 1.4, 0.28, 0.9, 0.07, 0.055, 10);
    g.fillStyle = ink('#8f6440'); D.ell(g, 0.3, 0.86, 0.08, 0.13);                                            // tête
    g.fillStyle = ink('#a36a3e'); leaf(g, 0.3, 0.76, 0.32, -PI / 2, 0.5);                                   // le nez en feuille
    g.fillStyle = ink('#e0c08a', 'print'); D.ell(g, 0.33, 0.9, 0.03, 0.03);
    g.fillStyle = ink('#c9a26a', 'print'); for (let i = 0; i < 6; i++) D.ell(g, 0.2 + (i % 2) * 0.06, 1.2 + i * 0.22, 0.025, 0.06);
  }, { w: 1.6, h: 3.4, name: 'langaha', base: '#6b4c38' });
}

/** Microcèbe : le plus petit primate du monde, roux, aux grands yeux, sur une branche fine. */
export function microcebe() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6b4c38'); limb(g, -0.2, 0, -0.1, 0.8, 0.0, 1.5, 0.16, 0.1, 8); limb(g, -1.1, 1.3, 0.0, 1.45, 1.1, 1.65, 0.08, 0.06, 10);   // branche
    g.fillStyle = ink('#557a45'); leaf(g, 1.05, 1.65, 0.45, 0.4, 0.4); leaf(g, -1.05, 1.3, 0.4, 2.9, 0.4);
    g.fillStyle = ink('#9c5a34'); limb(g, -0.25, 1.55, -0.75, 1.35, -0.85, 0.85, 0.09, 0.05, 8);            // queue
    g.fillStyle = ink('#b06a3c'); D.ell(g, 0.0, 1.75, 0.32, 0.27);                                           // corps
    g.fillStyle = ink('#b06a3c'); D.ell(g, 0.12, 2.12, 0.24, 0.22);                                           // tête
    g.fillStyle = ink('#c98a5a'); D.ell(g, -0.03, 2.33, 0.08, 0.1); D.ell(g, 0.27, 2.33, 0.08, 0.1);          // oreilles
    g.fillStyle = ink('#f0d9a8', 'print'); D.ell(g, 0.12, 2.04, 0.1, 0.07);                                   // museau pâle
    g.fillStyle = ink('#f2c24a', 'print'); D.ell(g, 0.03, 2.16, 0.075, 0.075); D.ell(g, 0.22, 2.16, 0.075, 0.075);   // yeux qui brillent
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, 0.03, 2.16, 0.035, 0.04); D.ell(g, 0.22, 2.16, 0.035, 0.04);
  }, { w: 2.4, h: 2.5, name: 'microcebe', base: '#5b4636' });
}

/** Lépilémur à pieds blancs : accroché à la verticale d'un tronc épineux, gris, aux grands yeux ronds. */
export function lepilemur() {
  return piece((g, ink) => {
    g.fillStyle = ink(P2.shade(C.spiny, -0.1)); limb(g, 0.35, 0, 0.3, 1.8, 0.4, 3.6, 0.24, 0.17, 10);       // tronc de didierea
    g.fillStyle = ink(C.spinyL, 'print'); for (let y = 0.3; y < 3.4; y += 0.3) D.rect(g, 0.15, y, 0.4, 0.03);
    g.fillStyle = ink('#7a6e62'); limb(g, -0.05, 1.2, -0.25, 0.7, -0.15, 0.2, 0.1, 0.06, 8);                 // queue
    g.fillStyle = ink('#8f8377'); D.ell(g, 0.0, 1.85, 0.3, 0.6);                                              // corps
    g.fillStyle = ink('#f2ece0'); D.ell(g, 0.3, 1.3, 0.13, 0.08); D.ell(g, 0.32, 2.15, 0.12, 0.07);           // pieds et mains blancs
    g.fillStyle = ink('#8f8377'); D.ell(g, 0.05, 2.65, 0.27, 0.25);                                           // tête
    g.fillStyle = ink('#6e645a'); D.ell(g, -0.12, 2.88, 0.09, 0.1); D.ell(g, 0.22, 2.88, 0.09, 0.1);
    g.fillStyle = ink('#f2c24a', 'print'); D.ell(g, -0.04, 2.68, 0.09, 0.09); D.ell(g, 0.16, 2.68, 0.09, 0.09);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -0.04, 2.68, 0.045, 0.05); D.ell(g, 0.16, 2.68, 0.045, 0.05); D.ell(g, 0.06, 2.5, 0.04, 0.03);
  }, { w: 1.8, h: 3.7, name: 'lepilemur', base: '#5a6a40' });
}

// ---------------------------------------------------------------------------------------------------------------
// CÔTE ET LAGON
// ---------------------------------------------------------------------------------------------------------------
// une bande de vagues au pied d'une pièce marine : écume crème sur deux tons de bleu
function waves(g, ink, w, h = 0.5) {
  g.fillStyle = ink(C.seaD); D.rect(g, -w / 2, 0, w, h * 0.7, h * 0.3);
  g.fillStyle = ink(C.sea); for (let x = -w / 2 + 0.3; x < w / 2; x += 0.7) D.ell(g, x, h * 0.62, 0.42, h * 0.32);
  g.fillStyle = ink(C.foam, 'print'); for (let x = -w / 2 + 0.3; x < w / 2; x += 0.7) D.ell(g, x + 0.12, h * 0.86, 0.22, 0.06);
}

/** Baleine à bosse en plein saut : dos ardoise, ventre plissé blanc, immenses nageoires pectorales, gerbe d'écume. */
export function humpback() {
  return piece((g, ink) => {
    const P = [-0.6, 0.6, -0.2, 3.6, 1.2, 5.8];                                                            // l'arc du corps
    g.fillStyle = ink('#3b4a56'); limb(g, ...P, 1.9, 0.9, 18);
    g.fillStyle = ink('#eae6da'); limb(g, -0.2, 0.6, 0.35, 3.4, 1.55, 5.5, 0.9, 0.45, 18);                  // ventre clair
    g.fillStyle = ink('#9aa6ac', 'print');                                                                    // sillons ventraux
    for (let k = 0; k < 5; k++) { const o = -0.05 + k * 0.12; limb(g, 0.15 + o, 1.2, 0.55 + o, 3.3, 1.45 + o * 0.6, 5.1, 0.04, 0.03, 10); }
    g.fillStyle = ink('#eae6da'); leaf(g, 0.55, 3.6, 3.1, -0.15, 0.18);                                     // nageoire pectorale
    g.fillStyle = ink('#3b4a56', 'print'); for (let k = 1; k < 6; k++) D.ell(g, 0.55 + Math.cos(-0.15) * k * 0.5, 3.6 + Math.sin(-0.15) * k * 0.5 + 0.12, 0.06, 0.05);
    g.fillStyle = ink('#2d3a44', 'print'); for (const [x, y] of [[0.9, 5.6], [0.6, 5.35], [1.05, 5.2], [0.4, 5.0]]) D.ell(g, x, y, 0.09, 0.08);   // tubercules
    g.fillStyle = ink('#22262b', 'print'); D.ell(g, 1.25, 4.6, 0.07, 0.06);
    g.fillStyle = ink(C.seaL); for (const [x, y, r] of [[-1.6, 0.7, 0.7], [1.2, 0.8, 0.8], [-0.4, 1.2, 0.6], [2.1, 0.5, 0.5]]) D.ell(g, x, y, r, r * 0.9);   // gerbe
    g.fillStyle = ink(C.foam, 'print'); for (const [x, y] of [[-1.4, 1.2], [1.4, 1.35], [-2.2, 0.6], [2.4, 0.9], [0.2, 1.6]]) D.ell(g, x, y, 0.18, 0.16);
    waves(g, ink, 6.2, 0.8);
  }, { w: 6.6, h: 6.4, name: 'baleine a bosse', base: '#2d3a44' });
}

/** Requin-baleine : le plus grand poisson du monde, dos bleu nuit constellé de points blancs, gueule large et plate. */
export function whaleShark() {
  return piece((g, ink) => {
    g.fillStyle = ink('#34516a'); D.poly(g, [[2.6, 1.0], [3.3, 2.2], [3.1, 1.05], [3.35, 0.2], [2.6, 0.9]]);   // nageoire caudale
    g.fillStyle = ink('#34516a'); D.poly(g, [[0.1, 1.5], [0.6, 2.35], [1.0, 1.45]]);                           // dorsale
    g.fillStyle = ink('#3e5f7a'); D.poly(g, Array.from({ length: 30 }, (_, i) => { const a = (i / 29) * 2 * PI; return [Math.cos(a) * 1.9 + 0.7 - (Math.cos(a) > 0 ? 0 : 0.2), 1.0 + Math.sin(a) * (Math.cos(a) > 0 ? 0.45 : 0.6) * (1 - Math.max(0, Math.cos(a)) * 0.5)]; }));
    g.fillStyle = ink('#c9d6d6'); D.ell(g, -0.2, 0.78, 1.3, 0.22);                                             // ventre pâle
    g.fillStyle = ink('#34516a'); leaf(g, -0.3, 0.75, 1.0, -2.3, 0.32);                                        // pectorale
    g.fillStyle = ink('#eef2ea', 'print'); for (let i = 0; i < 26; i++) { const x = -1.0 + (i % 9) * 0.38, y = 1.05 + Math.floor(i / 9) * 0.2 + (i % 2) * 0.06; if (x < 2.4) D.ell(g, x, y, 0.05, 0.05); }
    g.fillStyle = ink('#d9e3e0', 'print'); for (const x of [-0.4, -0.2, 0.0]) D.rect(g, x, 0.85, 0.03, 0.45);  // fentes branchiales
    g.fillStyle = ink('#1f2c36', 'print'); D.rect(g, -1.4, 0.82, 0.5, 0.06, 0.03); D.ell(g, -1.05, 1.12, 0.05, 0.05);   // gueule et œil
    waves(g, ink, 5.2, 0.55);
  }, { w: 5.4, h: 2.7, name: 'requin-baleine', base: '#2a3e50' });
}

/** Tortue verte qui nage : carapace olive aux écailles marbrées, nageoires en aile, tête tachetée. */
export function seaTurtle() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6f7a4a'); leaf(g, -0.2, 0.95, 1.3, 2.6, 0.32); leaf(g, 0.55, 0.85, 0.7, -0.5, 0.36);   // nageoires
    g.fillStyle = ink('#5c4a32'); D.poly(g, Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * PI; return [Math.cos(a) * 1.0 + 0.1, 0.7 + Math.sin(a) * 0.65]; }));
    g.fillStyle = ink('#8a6a3e', 'print');
    for (const [x, y, r] of [[0.1, 1.05, 0.2], [-0.4, 0.95, 0.17], [0.6, 0.95, 0.17], [-0.6, 0.78, 0.13], [0.8, 0.78, 0.13]]) D.ell(g, x, y, r, r * 0.8);
    g.fillStyle = ink('#d8c99a'); D.rect(g, -0.9, 0.62, 2.0, 0.12, 0.06);                                     // plastron
    g.fillStyle = ink('#7d8650'); D.ell(g, 1.25, 0.9, 0.3, 0.22);                                              // tête
    g.fillStyle = ink('#d8c99a', 'print'); for (const [x, y] of [[1.2, 1.0], [1.35, 0.85], [1.1, 0.82]]) D.ell(g, x, y, 0.05, 0.04);
    g.fillStyle = ink('#22262b', 'print'); D.ell(g, 1.38, 0.95, 0.04, 0.04);
    waves(g, ink, 3.4, 0.5);
  }, { w: 3.6, h: 1.8, name: 'tortue verte', base: '#3f4a30' });
}

/** Palétuvier (croisé) : racines-échasses arquées qui plongent dans la vase, couronne dense vert sombre. */
export function mangrove(seed, { h = 6 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), top = h * 0.45;
    g.fillStyle = ink('#5b4636');
    for (let i = 0; i < 7; i++) { const x = (i / 6 - 0.5) * h * 0.55; limb(g, x * 0.25, top * 0.7, x * 0.8, top * 0.65, x, 0, 0.12, 0.1, 10); }
    limb(g, 0, top * 0.6, 0.05, top * 0.9, 0, top * 1.15, 0.3, 0.2, 8);
    g.fillStyle = ink(C.mangrove); for (let i = 0; i < 7; i++) { const a = (i / 6) * PI; D.ell(g, Math.cos(a) * h * 0.28, top + h * 0.18 + Math.sin(a) * h * 0.16, h * 0.17, h * 0.12); }
    g.fillStyle = ink(P2.shade(C.mangrove, 0.12)); for (let i = 0; i < 10; i++) { const a = r() * PI; leaf(g, Math.cos(a) * h * 0.22, top + h * 0.2 + Math.sin(a) * h * 0.12, h * 0.1, a, 0.36); }
    g.fillStyle = ink('#c9b76a', 'print'); for (let i = 0; i < 6; i++) D.ell(g, (r() - 0.5) * h * 0.4, top + h * 0.2 + r() * h * 0.15, 0.06, 0.09);   // propagules
    g.fillStyle = ink(C.seaD); D.rect(g, -h * 0.34, 0, h * 0.68, 0.22, 0.1);                                    // l'eau saumâtre
  }, { w: h * 0.75, h: h * 0.82, name: 'paletuvier', base: '#2e4a36' });
}

/** Récif corallien : coraux branchus orange, corail cerveau, gorgone violette en éventail, petits poissons. */
export function coral(seed, { w = 4.2 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink('#8a5a8e'); for (let i = 0; i < 9; i++) { const a = PI * (0.25 + i * 0.06); limb(g, -1.2, 0.2, -1.2 + Math.cos(a) * 0.6, 0.2 + Math.sin(a) * 0.9, -1.2 + Math.cos(a) * 1.0, 0.2 + Math.sin(a) * 1.9, 0.08, 0.05, 6); }   // gorgone
    g.fillStyle = ink(C.reef);
    for (let i = 0; i < 6; i++) { const x = 0.2 + i * 0.28, hh = 0.9 + r() * 0.8; limb(g, x, 0.2, x + (r() - 0.5) * 0.4, hh * 0.6, x + (r() - 0.5) * 0.6, hh, 0.18, 0.1, 8); }
    g.fillStyle = ink('#f0b45a'); for (let i = 0; i < 5; i++) D.ell(g, 0.3 + r() * 1.4, 0.8 + r() * 0.9, 0.09, 0.09);
    g.fillStyle = ink('#c9a26a'); D.ell(g, -0.3, 0.35, 0.65, 0.45);                                             // corail cerveau
    g.fillStyle = ink('#9a7a4a', 'print'); for (let k = 0; k < 4; k++) limb(g, -0.8 + k * 0.1, 0.3 + k * 0.1, -0.3, 0.55 + k * 0.06, 0.2 - k * 0.1, 0.3 + k * 0.1, 0.04, 0.04, 8);
    g.fillStyle = ink('#f2d04a'); for (const [x, y] of [[1.4, 2.0], [-0.5, 1.6]]) { D.ell(g, x, y, 0.2, 0.11); D.poly(g, [[x + 0.18, y], [x + 0.34, y + 0.1], [x + 0.34, y - 0.1]]); }
    g.fillStyle = ink('#2b2622', 'print'); for (const [x, y] of [[1.3, 2.02], [-0.6, 1.62]]) D.ell(g, x, y, 0.03, 0.03);
    g.fillStyle = ink(C.sand); D.rect(g, -w / 2, 0, w, 0.3, 0.12);
  }, { w, h: 2.4, name: 'recif', base: '#5c3c50' });
}

/** Poisson-clown, à moitié caché entre les tentacules d'une anémone. */
export function clownfish() {
  return piece((g, ink) => {
    g.fillStyle = ink('#a05a7a'); D.rect(g, -0.45, 0, 0.9, 0.4, 0.15);
    g.fillStyle = ink('#d98aa8'); for (let i = 0; i < 11; i++) { const x = -0.6 + i * 0.12; limb(g, x * 0.6, 0.35, x, 0.75, x * 1.25 + (i % 2 ? 0.08 : -0.08), 1.05 + (i % 3) * 0.08, 0.09, 0.05, 6); }
    g.fillStyle = ink('#e07a2a'); D.ell(g, 0.12, 0.82, 0.26, 0.15); D.poly(g, [[0.36, 0.82], [0.52, 0.94], [0.52, 0.7]]);
    g.fillStyle = ink('#f4f0e2', 'print'); D.rect(g, 0.0, 0.69, 0.05, 0.26);
    g.fillStyle = ink('#2b2622', 'print'); D.ell(g, -0.06, 0.85, 0.025, 0.025);
    g.fillStyle = ink('#e3a2bc'); for (let i = 0; i < 5; i++) { const x = -0.5 + i * 0.25; limb(g, x * 0.7, 0.35, x + 0.06, 0.8, x - 0.05, 1.15, 0.08, 0.05, 6); }   // tentacules devant
  }, { w: 1.6, h: 1.3, name: 'poisson-clown', base: '#7a3e5a' });
}

/** Crabe fantôme : couleur du sable, yeux en cornes dressées, il ne sort qu'à la nuit sur l'estran. */
export function ghostCrab() {
  return piece((g, ink) => {
    g.fillStyle = ink('#cbb48a'); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) limb(g, s * 0.3, 0.35, s * (0.6 + k * 0.1), 0.45 + k * 0.05, s * (0.75 + k * 0.12), 0.0, 0.07, 0.04, 6);
    g.fillStyle = ink('#e2cfa5'); D.ell(g, 0, 0.45, 0.45, 0.24);                                                // carapace
    g.fillStyle = ink('#d6bf92'); D.ell(g, -0.55, 0.55, 0.2, 0.13); D.ell(g, 0.5, 0.5, 0.14, 0.1);            // pinces
    g.fillStyle = ink('#3b2a1e'); for (const x of [-0.15, 0.15]) { D.rect(g, x - 0.025, 0.6, 0.05, 0.3); D.ell(g, x, 0.93, 0.06, 0.08); }   // yeux en cornes
    g.fillStyle = ink('#b49c72', 'print'); for (let i = 0; i < 6; i++) D.ell(g, -0.3 + i * 0.12, 0.42 + (i % 2) * 0.08, 0.03, 0.03);
    g.fillStyle = ink(C.sand); D.rect(g, -0.9, 0, 1.8, 0.1, 0.05);
  }, { w: 1.8, h: 1.05, name: 'crabe fantome', base: '#8f7a54' });
}

/** Cocotier de la plage (croisé) : stipe penché, palmes en éventail, noix de coco. */
export function coconut(seed, { h = 8 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), lean = (r() - 0.5) * 1.6, tx = lean, ty = h * 0.78;
    g.fillStyle = ink('#8a6a48'); limb(g, 0, 0, lean * 0.2, h * 0.45, tx, ty, 0.34, 0.2, 14);
    g.fillStyle = ink('#6f5238', 'print'); for (let t = 0.1; t < 0.95; t += 0.08) { const [x, y] = P2.limbPoint(0, 0, lean * 0.2, h * 0.45, tx, ty, t); D.rect(g, x - 0.14, y, 0.28, 0.03); }
    for (let i = 0; i < 9; i++) { const a = PI * (0.05 + i * 0.11) + (r() - 0.5) * 0.15; g.fillStyle = ink(i % 2 ? '#5f8a4a' : '#4e7a40'); leaf(g, tx, ty, h * (0.32 + r() * 0.08), a - (a > PI / 2 ? -0.35 : 0.35), 0.16); }
    g.fillStyle = ink('#6b4c2a'); for (const [dx, dy] of [[-0.18, -0.1], [0.15, -0.12], [0, -0.25]]) D.ell(g, tx + dx, ty + dy, 0.16, 0.16);
  }, { w: h * 0.75, h: h * 1.02, name: 'cocotier', base: '#3a5f42' });
}

/** Pirogue à balancier des Vezo : coque creusée, balancier, voile carrée rapiécée. */
export function pirogue() {
  return piece((g, ink) => {
    g.fillStyle = ink('#e8dcc0'); D.poly(g, [[-0.1, 0.65], [-0.1, 3.2], [1.5, 0.9]]);                            // voile
    g.fillStyle = ink('#c9a26a', 'print'); D.rect(g, 0.1, 1.5, 0.5, 0.45); D.rect(g, 0.2, 2.3, 0.3, 0.3);
    g.fillStyle = ink('#6b4c38'); D.rect(g, -0.16, 0.5, 0.08, 2.8);                                                 // mât
    g.fillStyle = ink('#7a4e30'); D.poly(g, [[-1.8, 0.75], [1.9, 0.75], [1.5, 0.3], [-1.5, 0.3]]);                  // coque
    g.fillStyle = ink('#c47a52', 'print'); D.rect(g, -1.5, 0.58, 3.0, 0.07);
    g.fillStyle = ink('#5b4636'); D.rect(g, -0.9, 0.75, 0.06, 0.35); D.rect(g, 0.7, 0.75, 0.06, 0.35); D.rect(g, -1.1, 1.05, 2.0, 0.06);   // balancier
    waves(g, ink, 4.2, 0.45);
  }, { w: 4.4, h: 3.3, name: 'pirogue', base: '#3f4a40' });
}

/** Crête de vague isolée, pour animer la surface du lagon. */
export function waveCrest(seed, { w = 2.6 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink(C.seaD); D.ell(g, 0, 0.1, w * 0.48, 0.35);
    g.fillStyle = ink(C.sea); D.ell(g, (r() - 0.5) * 0.3, 0.28, w * 0.36, 0.3);
    g.fillStyle = ink(C.foam); leaf(g, -w * 0.3, 0.45, w * 0.55, 0.15, 0.2);
    g.fillStyle = ink(C.seaL, 'print'); for (let i = 0; i < 4; i++) D.ell(g, (r() - 0.5) * w * 0.6, 0.2 + r() * 0.2, 0.12, 0.04);
  }, { w, h: 0.9, name: 'vague', base: C.seaD });
}

// ---------------------------------------------------------------------------------------------------------------
// HAUTES TERRES CENTRALES (rizières en gradins, bois de tapia, ruisseaux de montagne, quartzites d'Itremo)
// ---------------------------------------------------------------------------------------------------------------

/** Rizières en terrasses : une colline taillée en gradins. Chaque gradin porte une bande de riz (deux verts) ou une
 *  eau de repiquage qui reflète le ciel, retenue par une diguette de latérite. */
export function riceTerraces(seed, { w = 12, h = 6, tiers = 5, flooded = 0.35 } = {}) {
  const r = P2.rng(seed), th = h / tiers;
  const half = (i) => (w / 2) * (1 - (i / tiers) * 0.7);
  const right = [[w / 2, 0]];
  for (let i = 0; i < tiers; i++) {
    const x0 = half(i), x1 = half(i + 1), d = x0 - x1, y = (i + 1) * th;
    right.push([x0 - d * 0.22, y - th * 0.12], [x1 + d * 0.12, y]);
  }
  const pts = [...right, [0, h * 1.03], ...right.slice().reverse().map(([x, y]) => [-x, y])];
  const wet = Array.from({ length: tiers }, () => r() < flooded);
  return [P2.roughen(pts, r, { amp: 0.008 }), (P) => {
    P.gradient(P2.shade(C.laterite, 0.06), P2.shade(C.lateriteD, -0.06), 0.3); P.felt(0.5);
    for (let i = 0; i < tiers; i++) {                                         // le champ de chaque gradin
      const y0 = i * th, y1 = (i + 1) * th, xa = half(i), xb = half(i + 1), d = xa - xb;
      const col = wet[i] ? C.paddy : i % 2 ? C.rice : C.riceL;
      P.layer((g) => { g.fillStyle = col; g.beginPath(); g.moveTo(-xa + d * 0.06, y0 + th * 0.16); g.lineTo(xa - d * 0.06, y0 + th * 0.16); g.lineTo(xa - d * 0.2, y1 - th * 0.2); g.lineTo(-xa + d * 0.2, y1 - th * 0.2); g.closePath(); g.fill(); }, col, { lip: 0.8, shadow: 0.9 });
    }
    P.draw((g) => {                                                            // rangs de riz, reflets du ciel dans l'eau
      const q = P2.rng(seed + 11);
      for (let i = 0; i < tiers; i++) {
        const y0 = i * th + th * 0.2, y1 = (i + 1) * th - th * 0.24, xa = half(i) - (half(i) - half(i + 1)) * 0.12;
        if (wet[i]) {
          g.fillStyle = 'rgba(244,248,240,0.55)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse((q() - 0.5) * xa * 1.6, y0 + q() * (y1 - y0), 0.35 + q() * 0.5, 0.05, 0, 0, 7); g.fill(); }
          g.fillStyle = '#5f8a3a'; for (let x = -xa + 0.3; x < xa - 0.2; x += 0.45) for (const yy of [y0 + 0.12, (y0 + y1) / 2]) { g.beginPath(); g.ellipse(x + (q() - 0.5) * 0.1, yy, 0.05, 0.1, 0, 0, 7); g.fill(); }
        } else {
          g.strokeStyle = P2.shade(i % 2 ? C.rice : C.riceL, -0.22); g.lineWidth = 0.05;
          for (let x = -xa + 0.25; x < xa - 0.15; x += 0.3) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 0.04, y1); g.stroke(); }
        }
      }
    });
    P.innerShade(P2.shade(C.lateriteD, -0.4), { alpha: 0.3, blurPx: 10 });
  }];
}

/** Tapia (croisé) : petit arbre trapu au tronc tordu et à l'écorce épaisse qui résiste au feu, couronne ronde de
 *  feuilles coriaces, fruits jaune-brun (voan'tapia). */
export function tapia(seed, { h = 5.5 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), w = h, cy = h * 0.64;
    g.fillStyle = ink('#4f3e33'); limb(g, 0, 0, -0.3, h * 0.25, 0.05, h * 0.52, h * 0.13, h * 0.08, 10);
    limb(g, 0, h * 0.36, -w * 0.13, h * 0.46, -w * 0.22, h * 0.6, h * 0.055, h * 0.03, 8); limb(g, 0.05, h * 0.42, w * 0.14, h * 0.5, w * 0.2, h * 0.62, h * 0.05, h * 0.028, 8);
    g.fillStyle = ink('#75645a', 'print'); for (let i = 0; i < 12; i++) D.rect(g, -h * 0.05 + r() * h * 0.08 - 0.1 * (i % 2), 0.15 + r() * h * 0.34, 0.05, 0.25 + r() * 0.35, 0.02);   // écorce fissurée
    g.fillStyle = ink('#4b6034'); for (let i = 0; i < 7; i++) { const a = (i / 6) * PI; D.ell(g, Math.cos(a) * w * 0.3, cy + Math.sin(a) * h * 0.15, w * 0.2, h * 0.15); }
    g.fillStyle = ink('#617a3e'); for (let i = 0; i < 16; i++) { const a = 0.15 + r() * (PI - 0.3), rr = 0.12 + r() * 0.22; D.ell(g, Math.cos(a) * w * rr * 1.35, cy + Math.sin(a) * h * rr * 0.75, w * 0.07, w * 0.05, a); }
    g.fillStyle = ink('#7f9550'); for (let i = 0; i < 8; i++) { const a = 0.4 + r() * (PI - 0.8); D.ell(g, Math.cos(a) * w * 0.2, cy + h * 0.04 + Math.sin(a) * h * 0.14, w * 0.055, w * 0.04, a); }
    g.fillStyle = ink('#c9973a', 'print'); for (let i = 0; i < 9; i++) D.ell(g, (r() - 0.5) * w * 0.75, cy - h * 0.06 + r() * h * 0.16, h * 0.018, h * 0.018);   // fruits
  }, { w: h * 1.05, h: h * 0.95, name: 'tapia', base: '#33452a' });
}

/** Landibe : le ver à soie sauvage des bois de tapia ; une chenille velue sur un rameau et deux cocons gris
 *  (soherina) suspendus, presque de la couleur de l'écorce. */
export function landibe() {
  return piece((g, ink) => {
    g.fillStyle = ink('#4f3e33'); limb(g, -0.1, 0, -0.05, 0.9, 0.15, 1.85, 0.2, 0.12, 8); limb(g, 0.1, 1.3, 0.6, 1.45, 1.05, 1.85, 0.1, 0.06, 8);   // rameau de tapia
    g.fillStyle = ink('#5d733d'); for (const [x, y, a] of [[1.05, 1.85, 0.7], [0.15, 1.85, 1.5], [-0.05, 1.0, 2.7], [0.75, 1.62, -0.2], [0.04, 1.55, 2.2]]) leaf(g, x, y, 0.5, a, 0.6);
    g.fillStyle = ink('#bcb197'); limb(g, 0.55, 1.5, 0.55, 1.45, 0.55, 1.36, 0.05, 0.05, 3); D.ell(g, 0.55, 1.14, 0.17, 0.3, 0.12);    // cocon pendu
    g.fillStyle = ink('#a69a80'); limb(g, -0.05, 0.92, -0.2, 0.9, -0.32, 0.8, 0.05, 0.05, 3); D.ell(g, -0.35, 0.6, 0.15, 0.28, -0.2);
    g.strokeStyle = ink('#ddd4bd', 'print'); g.lineWidth = 0.025;
    for (const [x, y, rx, ry] of [[0.55, 1.14, 0.17, 0.3], [-0.35, 0.6, 0.15, 0.28]]) for (const k of [-0.5, 0, 0.5]) { g.beginPath(); g.ellipse(x, y + k * ry * 0.6, rx * 0.8, ry * 0.25, 0, 0, PI); g.stroke(); }   // soie
    const body = Array.from({ length: 7 }, (_, i) => [0.32 + i * 0.1, 1.47 + i * 0.05 + Math.sin(i * 1.3) * 0.025]);
    g.fillStyle = ink('#6e5c4a'); for (const [x, y] of body) D.ell(g, x, y + 0.06, 0.07, 0.065);                 // chenille
    g.fillStyle = ink('#3a2c22'); D.ell(g, 1.02, 1.85, 0.07, 0.06);
    g.strokeStyle = ink('#e6d9bb', 'print'); g.lineWidth = 0.02;
    for (const [x, y] of body) for (const dx of [-0.04, 0.03]) { g.beginPath(); g.moveTo(x + dx, y + 0.1); g.lineTo(x + dx * 2, y + 0.2); g.stroke(); }   // poils
  }, { w: 2.2, h: 2.2, name: 'landibe', base: '#4f3e33' });
}

/** Mantella de Cowan : petite grenouille noire aux taches rouge orangé à la base des pattes, sur un rocher moussu au
 *  bord d'un ruisseau de montagne. */
export function mantella() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6f9aa0'); D.ell(g, 0.1, 0.15, 1.45, 0.15);                                             // le ruisseau
    g.fillStyle = ink('#6f6c65'); D.poly(g, [[-1.15, 0], [1.05, 0], [1.15, 0.55], [0.55, 1.05], [-0.4, 1.1], [-1.05, 0.7]]);   // rocher de granite
    g.fillStyle = ink(C.granite); D.poly(g, [[-0.9, 0.15], [0.5, 0.12], [0.55, 0.85], [-0.6, 0.92]]);
    g.fillStyle = ink('#5f8a46'); D.ell(g, -0.35, 1.06, 0.55, 0.13); D.ell(g, 0.7, 0.86, 0.35, 0.12); D.ell(g, -0.95, 0.5, 0.15, 0.3);   // mousse humide
    g.fillStyle = ink('#1f1c1a'); limb(g, -0.3, 1.24, -0.62, 1.34, -0.55, 1.12, 0.2, 0.1, 6); limb(g, -0.55, 1.12, -0.22, 1.08, 0.0, 1.12, 0.09, 0.06, 5);   // patte arrière repliée
    g.fillStyle = ink('#1f1c1a'); D.ell(g, 0.05, 1.33, 0.48, 0.22);                                             // corps
    g.fillStyle = ink('#1f1c1a'); D.ell(g, 0.5, 1.4, 0.2, 0.16);                                                // tête
    g.fillStyle = ink('#1f1c1a'); limb(g, 0.35, 1.26, 0.45, 1.14, 0.58, 1.12, 0.09, 0.06, 4);                   // patte avant
    g.fillStyle = ink('#d8432b', 'print'); D.ell(g, -0.42, 1.3, 0.13, 0.08); D.ell(g, 0.38, 1.22, 0.08, 0.06); D.ell(g, -0.25, 1.12, 0.1, 0.035);   // taches rouges
    g.fillStyle = ink('#4a4a48', 'print'); D.ell(g, 0.55, 1.47, 0.06, 0.055);
    g.fillStyle = ink('#d8d4c8', 'print'); D.ell(g, 0.56, 1.48, 0.02, 0.02); for (const [x, w] of [[-1.0, 0.2], [-0.2, 0.12], [0.9, 0.16]]) D.ell(g, x, 0.08, w, 0.025);
  }, { w: 3.1, h: 1.9, name: 'mantella', base: '#4a4842' });
}

/** Pachypodium brevicaule : un tronc plat et bosselé, gris argenté, à ras d'une dalle de quartzite, quelques
 *  feuilles et de grandes fleurs jaune vif. */
export function brevicaule(seed = 1) {
  return piece((g, ink) => {
    const r = P2.rng(seed);
    g.fillStyle = ink(C.quartz); D.poly(g, [[-1.55, 0], [1.55, 0], [1.35, 0.45], [0.6, 0.6], [-0.7, 0.55], [-1.4, 0.35]]);   // quartzite
    g.fillStyle = ink(P2.shade(C.quartz, -0.12)); D.poly(g, [[0.25, 0], [1.55, 0], [1.35, 0.45], [0.6, 0.55]]);
    g.fillStyle = ink('#a6aa9a'); for (const [x, y, rx, ry] of [[-0.85, 0.66, 0.3, 0.18], [0.85, 0.68, 0.32, 0.18], [-0.45, 0.74, 0.5, 0.27], [0.35, 0.76, 0.55, 0.28], [0.0, 0.92, 0.45, 0.24]]) D.ell(g, x, y, rx, ry);   // le tronc plat
    const stems = [[-0.15, 0.95, -0.25, 1.65], [0.4, 0.95, 0.6, 1.5], [0.15, 1.0, 0.2, 1.8]];
    g.fillStyle = ink('#6d7a48'); for (const [x0, y0, x1, y1] of stems) limb(g, x0, y0, (x0 + x1) / 2, (y0 + y1) / 2, x1, y1, 0.06, 0.04, 5);   // hampes
    g.fillStyle = ink('#4f7a45'); for (const [x, y] of [[-0.65, 0.86], [0.3, 1.02], [0.85, 0.8]]) for (let k = 0; k < 4; k++) leaf(g, x, y, 0.3, PI * (0.2 + k * 0.2), 0.32);
    g.fillStyle = ink('#f2c62e'); for (const [, , x, y] of stems) for (let k = 0; k < 5; k++) leaf(g, x, y, 0.24, k * 2 * PI / 5 + 0.3, 0.62);   // fleurs
    g.fillStyle = ink('#c98d1e', 'print'); for (const [, , x, y] of stems) D.ell(g, x, y, 0.06, 0.06);
    g.fillStyle = ink('#c9ccbc', 'print'); D.ell(g, -0.25, 0.95, 0.28, 0.07); D.ell(g, 0.45, 0.85, 0.2, 0.05);
    g.fillStyle = ink('#5e6052', 'print'); for (let i = 0; i < 26; i++) D.ell(g, (r() - 0.5) * 1.9, 0.55 + r() * 0.45, 0.03, 0.03);   // épines
    g.fillStyle = ink('#c7b8a6', 'print'); for (let i = 0; i < 6; i++) D.rect(g, -1.3 + r() * 2.5, 0.08 + r() * 0.3, 0.3, 0.025);   // veines du quartzite
  }, { w: 3.3, h: 2.0, name: 'pachypodium brevicaule', base: '#6f705e' });
}

/** Tenrec rayé des hautes terres : petit insectivore noir rayé de clair, museau pointu, sans queue, hérissé de
 *  piquants ; il fouille l'herbe la nuit à la recherche de vers de terre. */
export function tenrec() {
  return piece((g, ink) => {
    g.fillStyle = ink('#6f7f45'); D.ell(g, 0.05, 0.15, 1.35, 0.15);                                           // touffe d'herbe
    g.fillStyle = ink('#2a2420'); for (const x of [-0.35, 0.5]) D.rect(g, x - 0.08, 0.06, 0.16, 0.35, 0.05);   // pattes
    g.fillStyle = ink('#1c1816'); for (let i = 0; i < 12; i++) { const a = PI * (0.12 + 0.76 * i / 11); leaf(g, 0.1 + Math.cos(a) * 0.62, 0.52 + Math.sin(a) * 0.34, 0.3, a + 0.25, 0.22); }   // piquants
    g.fillStyle = ink('#2a2420'); D.ell(g, 0.1, 0.55, 0.78, 0.42);                                             // corps
    g.fillStyle = ink('#2a2420'); D.poly(g, [[-0.5, 0.75], [-1.2, 0.42], [-1.22, 0.34], [-0.55, 0.3]]);        // museau pointu
    g.strokeStyle = ink('#e6d9a8', 'print'); g.lineWidth = 0.07; g.lineCap = 'round';
    for (const f of [0.45, 0.68, 0.9]) { g.beginPath(); g.ellipse(0.12, 0.52, 0.76 * f, 0.4 * f, 0, PI * 0.12, PI * 0.88); g.stroke(); }   // bandes claires
    g.fillStyle = ink('#e6d9a8', 'print'); D.ell(g, -0.62, 0.66, 0.16, 0.035, -0.3);
    g.fillStyle = ink('#0e0c0b', 'print'); D.ell(g, -0.66, 0.56, 0.055, 0.05); D.ell(g, -1.2, 0.38, 0.05, 0.045);
    g.fillStyle = ink('#c48a8a', 'print'); limb(g, -0.25, 0.12, -0.6, 0.02, -0.95, 0.1, 0.05, 0.04, 6);       // un ver de terre
    g.fillStyle = ink('#8fa058', 'print'); for (let i = 0; i < 9; i++) leaf(g, -1.2 + i * 0.3, 0.05, 0.28, PI * (0.3 + (i % 3) * 0.2), 0.18);
  }, { w: 3.2, h: 1.95, name: 'tenrec raye', base: '#2a2420' });
}

/** Maison des Hautes Terres : deux niveaux de brique rouge, toit pentu, véranda à colonnes fines à l'étage. */
export function highHouse(seed, { tone = 0 } = {}) {
  return piece((g, ink) => {
    const r = P2.rng(seed), brick = P2.shade(C.brick, tone);
    g.fillStyle = ink(brick); D.rect(g, -1.5, 0, 3.0, 2.6);
    g.fillStyle = ink('#4b3b2f'); D.poly(g, [[-1.85, 2.5], [1.85, 2.5], [0.95, 4.2], [-0.95, 4.2]]);           // toit de chaume
    g.fillStyle = ink('#6b4c3a'); D.rect(g, -1.65, 1.22, 3.3, 0.12);                                          // plancher de la véranda
    g.fillStyle = ink('#eadcbc'); for (const x of [-1.45, -0.5, 0.5, 1.45]) D.rect(g, x - 0.05, 1.32, 0.1, 1.2);   // colonnes
    g.fillStyle = ink('#eadcbc'); D.rect(g, -1.5, 1.6, 3.0, 0.06);                                            // garde-corps
    g.fillStyle = ink('#34414a', 'print'); D.rect(g, -0.25, 0, 0.5, 0.95); for (const x of [-1.05, 0.75]) D.rect(g, x, 0.4, 0.32, 0.5);   // porte et fenêtres
    for (const x of [-0.95, 0.65]) D.rect(g, x, 1.75, 0.3, 0.5);
    g.fillStyle = ink(P2.shade(brick, -0.2), 'print'); for (let i = 0; i < 26; i++) D.rect(g, -1.4 + r() * 2.6, 0.1 + r() * 2.3, 0.22, 0.03);   // joints de brique
    g.fillStyle = ink('#6e5a44', 'print'); for (let i = 0; i < 14; i++) { const t = r(); D.rect(g, -1.7 + t * 3.4 * 0.95, 2.6 + r() * 1.4 * (1 - Math.abs(t - 0.5)), 0.03, 0.35); }   // brins de chaume
  }, { w: 3.9, h: 4.3, name: 'maison des hautes terres', base: '#5a3a2c' });
}
