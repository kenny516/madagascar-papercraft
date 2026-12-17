// L'interface du livre : couverture, onglets des régions, mini-carte, fiches des espèces, carnet de découvertes,
// sélection des pièces dans la scène 3D, déplacements de la caméra et heure du jour.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { REGIONS, SPECIES, STATUTS, ISLAND, QUIZ, SOURCES } from './data.js';
import * as K from './pieces.js';
import { Ambience } from './sound.js';
import { track } from './analytics.js';

const $ = (s) => document.querySelector(s);
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const REG = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
const SP = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
const REGION_COL = { est: '#4e7a4c', hautes: '#8a9f3a', tsingy: '#8f8a80', baobabs: '#b8643e', sud: '#d9a441', lagon: '#3f7d86' };

// ---- la carte de l'île (dessinée à la main en longitude / latitude) --------------------------------------------------
const COAST = [[49.27, -11.95], [49.6, -12.5], [49.95, -13.1], [50.17, -14.2], [50.25, -15.0], [50.48, -15.4], [50.2, -15.9], [49.85, -15.45], [49.65, -15.6], [49.75, -16.4], [49.45, -17.2], [49.3, -18.2], [48.95, -19.4], [48.6, -20.4], [48.2, -21.6], [47.85, -22.6], [47.6, -23.4], [47.2, -24.6], [46.9, -25.1], [46.2, -25.2], [45.5, -25.55], [45.1, -25.55], [44.4, -25.2], [43.9, -24.6], [43.65, -23.6], [43.5, -22.8], [43.3, -22.0], [43.75, -21.2], [44.25, -20.3], [44.4, -19.6], [44.2, -18.8], [43.95, -17.8], [44.35, -16.8], [44.45, -16.2], [45.2, -15.9], [46.0, -15.7], [46.5, -15.4], [47.1, -14.8], [47.45, -14.2], [47.9, -13.6], [48.3, -13.4], [48.6, -13.0], [48.9, -12.5]];
const mp = ([lon, lat]) => [(lon - 43) * 20, (-lat - 11.5) * 20];
const coastPath = (() => { const r = P2.rng(3); return 'M' + COAST.map((p) => mp(p).map((v) => (v + (r() - 0.5) * 1.2).toFixed(1)).join(' ')).join(' L') + ' Z'; })();
// la mini-carte est une illustration en papier découpé (île inclinée) : les régions y sont placées à la main
const MAP_AT = { est: [63, 47], hautes: [52, 62], tsingy: [42, 44], baobabs: [39, 59], sud: [38, 82], lagon: [72, 34] };
function drawMap(svg) {
  svg.innerHTML = `<image href="assets/carte.webp" x="0" y="0" width="100" height="102.4"/>`;
  for (const r of REGIONS) {
    const [x, y] = MAP_AT[r.id] || [50, 50], g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'dot'); g.dataset.region = r.id; g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', r.nom);
    g.innerHTML = `<circle class="ring" cx="${x}" cy="${y}" r="4.6"/><circle class="core" cx="${x}" cy="${y}" r="1.6"/>`;
    svg.appendChild(g);
  }
}
function drawIsle(svg, { dots = false } = {}) {
  svg.innerHTML = `<path class="sea" d="${coastPath}" transform="translate(-4 3) scale(1.03)"/><path class="isle" d="${coastPath}"/>` +
    `<path class="isle isle2" d="${coastPath}" transform="translate(30 40) scale(.6)" opacity=".5" stroke="none"/>`;
  svg.querySelector('.isle').setAttribute('fill', '#c9744c');
  if (!dots) return;
  for (const r of REGIONS) {
    const [x, y] = mp(r.map), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'dot'); g.dataset.region = r.id; g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', r.nom);
    g.innerHTML = `<circle class="ring" cx="${x}" cy="${y}" r="7"/><circle class="core" cx="${x}" cy="${y}" r="2.4"/>`;
    svg.appendChild(g);
  }
}
if ($('#isle')) drawIsle($('#isle'));
$('#coverLead').textContent = ISLAND.intro;

// ---- vignettes : la vraie pièce de papier imprimée en 2D ---------------------------------------------------------------
const THUMB_PIECE = {
  indri: () => K.indri(), chameleon: () => K.chameleon(), ravinala: () => K.ravinala(77, { h: 11 }), orchid: () => K.orchid(5),
  fern: () => K.treeFern(31, { h: 9 }), ayeaye: () => K.ayeaye(), tsingyLandmark: () => K.tsingyBlade(502, { w: 11, h: 8.5, peaks: 4 }),
  sifaka: () => K.sifaka(), pachypodium: () => K.pachypodium(61, { h: 6.8 }), baobabHero: () => K.baobab(88, { h: 19, fat: 1.25 }),
  zebu: () => K.zebu(3, { coat: '#ddd0b6' }), fossa: () => K.fossa(), catta: () => K.catta(1), tortoise: () => K.tortoise(),
  didierea: () => K.didierea(71, { h: 9 }), aloeHero: () => K.aloe(41, { h: 4.4, tall: true }),
  uroplatus: () => K.uroplatus(), brookesia: () => K.brookesia(), langaha: () => K.langaha(), microcebe: () => K.microcebe(), lepilemur: () => K.lepilemur(),
  humpback: () => K.humpback(), whaleShark: () => K.whaleShark(), seaTurtle: () => K.seaTurtle(), mangrove: () => K.mangrove(63, { h: 7 }),
  terraces: () => K.riceTerraces(601, { w: 13, h: 6.5, tiers: 5, flooded: 0.3 }), tapia: () => K.tapia(71, { h: 6.2 }), landibe: () => K.landibe(),
  mantella: () => K.mantella(), brevicaule: () => K.brevicaule(3), tenrec: () => K.tenrec(),
  coral: () => K.coral(65), clownfish: () => K.clownfish(), ghostCrab: () => K.ghostCrab(),
};
const thumbCache = {};
// espèces qui ont une vraie illustration en papier découpé (assets/) : la fiche et le carnet la montrent
const ILLU = { catta: 'catta', parson: 'cameleon', baobab: 'baobab-grand', ravinala: 'ravinala', fosa: 'fossa', zebu: 'zebu', tsingy: 'tsingy',
  indri: 'indri', ayeaye: 'ayeaye', decken: 'decken', tortue: 'tortue', langaha: 'langaha', uroplatus: 'uroplatus', brookesia: 'brookesia',
  orchidee: 'orchidee', lepilemur: 'lepilemur', microcebe: 'microcebe', didierea: 'didierea', fougere: 'fougere', aloe: 'aloe', pachypodium: 'pachypodium',
  baleine: 'baleine', fano: 'tortue-verte', honko: 'paletuvier', recif: 'recif', clown: 'poisson-clown', crabe: 'crabe-fantome', requin: 'requin' };
const picOf = (sp) => (ILLU[sp.id] ? `assets/${ILLU[sp.id]}.webp` : thumb(sp));
let sheet = null;
function thumb(sp) {
  if (thumbCache[sp.id]) return thumbCache[sp.id];
  sheet ??= P2.paperSheet({ size: 256, color: '#faf6ee', seed: 3 });
  const [pts, paint] = THUMB_PIECE[sp.piece](), box = P2.bbox(pts), ppu = Math.min(70, 360 / Math.max(box.w, box.h));
  const card = P2.printCard(pts, { pxPerUnit: ppu, sheet, seed: 9, paint: (P) => { paint(P); P.rim({ width: Math.max(box.h, box.w) * 0.012 }); } });
  const c = card.canvas, pad = 14, out = document.createElement('canvas'); out.width = c.width + pad * 2; out.height = c.height + pad * 2;
  const g = out.getContext('2d');
  g.filter = 'blur(5px)'; g.globalAlpha = 0.35; g.drawImage(c, pad + 6, pad + 7); g.filter = 'none'; g.globalAlpha = 1;   // ombre portée douce
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#5a3214'; g.fillRect(0, 0, out.width, out.height); g.globalCompositeOperation = 'source-over';
  g.drawImage(c, pad, pad);
  return (thumbCache[sp.id] = out.toDataURL());
}

// ---- carnet : ce qui a été découvert (gardé entre les visites) --------------------------------------------------------
const KEY = 'mada-popup-carnet-v1';
const found = new Set((() => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } })().filter((id) => SP[id]));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...found])); } catch { /* stockage indisponible */ } };
const updateCount = () => { $('#count').textContent = `${found.size}/${SPECIES.length}`; };
updateCount();
// les cachés ne se signalent pas tant qu'on ne les a pas trouvés ; les nocturnes ne se lèvent qu'à la nuit
const hiddenNow = (sp) => !!sp.cache && !found.has(sp.id);
let isNight = false;
const N_CACHE = SPECIES.filter((s) => s.cache).length, N_NUIT = SPECIES.filter((s) => s.nuit).length;

// ---- les sons -------------------------------------------------------------------------------------------------------
const amb = new Ambience();
const SON = 'mada-popup-son';
let muted = (() => { try { return localStorage.getItem(SON) === 'off'; } catch { return false; } })();
amb.setMuted(muted);

// ---- la scène 3D ---------------------------------------------------------------------------------------------------
const { H, cam, featured, setNightLife } = await import('./scene.js');
const THREE = H.THREE, canvas = H.renderer.domElement;
canvas.setAttribute('aria-label', 'Diorama de Madagascar en papier');
H.sound.setMuted(muted);
const soundBtn = $('#soundBtn');
const paintSound = () => { soundBtn.lastElementChild.textContent = muted ? 'Muet' : 'Son'; soundBtn.setAttribute('aria-pressed', String(!muted)); };
paintSound();
soundBtn.onclick = () => {
  muted = !muted; amb.start(); amb.setMuted(muted); H.sound.setMuted(muted); paintSound();
  try { localStorage.setItem(SON, muted ? 'off' : 'on'); } catch { /* stockage indisponible */ }
};
const openBtn = $('#openBtn');
openBtn.disabled = false; openBtn.textContent = 'Ouvrir le livre';

let state = { region: null, species: null };
const narrow = () => innerWidth <= 1000;                                    // fiche en panneau bas : sujet décalé vers le haut
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function setGoal(g) {
  Object.assign(cam.goal, g);
  cam.goal.x = clamp(cam.goal.x, cam.BOUNDS.x0 + 18, cam.BOUNDS.x1 - 18);
  cam.goal.z = clamp(cam.goal.z, cam.BOUNDS.z0 + 22, cam.BOUNDS.z1 - 8);
}

// ---- onglets, carte des régions, carte de région -------------------------------------------------------------------
const tabs = $('#tabs');
const topBar = $('#top');
const syncTop = () => { if (!topBar.hidden) document.documentElement.style.setProperty('--topH', Math.round(topBar.getBoundingClientRect().bottom) + 'px'); };
new ResizeObserver(syncTop).observe(topBar); addEventListener('resize', syncTop);
const TAB_ICON = { '': 'home', est: 'plant', hautes: 'hautes', tsingy: 'tsingy', baobabs: 'baobab', sud: 'catta-s', lagon: 'lagon' };
const TAB_SHORT = { '': 'L’île', est: 'Est', hautes: 'Plateaux', tsingy: 'Tsingy', baobabs: 'Baobabs', sud: 'Sud', lagon: 'Lagon' };
const tabBtn = (id, label) => { const b = el('button', { class: 'btn', 'data-region': id, 'aria-pressed': 'false', title: label }, `<img class="ico" src="assets/${TAB_ICON[id]}.webp" alt=""><span class="lg">${label}</span><span class="sh">${TAB_SHORT[id]}</span>`); b.onclick = () => goRegion(id); tabs.appendChild(b); };
tabBtn('', 'Vue d’ensemble');
for (const r of REGIONS) tabBtn(r.id, r.nom.replace('Forêt humide de l’Est', 'Forêt de l’Est').replace('Forêt épineuse du Sud', 'Bush épineux').replace('Hautes Terres centrales', 'Hautes Terres'));
drawMap($('#map'));
for (const d of document.querySelectorAll('#map .dot')) {
  d.addEventListener('click', () => goRegion(d.dataset.region));
  d.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goRegion(d.dataset.region); } });
}

function renderRegionCard() {
  const card = $('#regionCard'), r = state.region ? REG[state.region] : null;
  card.classList.toggle('overview', !r);
  const list = r ? SPECIES.filter((s) => s.region === r.id) : SPECIES;
  card.innerHTML = r
    ? `<div class="label" style="color:${REGION_COL[r.id]}">${esc(r.lieu)}</div><h2>${esc(r.nom)}</h2><p>${esc(r.texte)}</p>`
    : `<div class="label">Vue d’ensemble</div><h2>L’Île Rouge en pop-up</h2><p>Cinq milieux, ${SPECIES.length} espèces à découvrir, dont ${N_NUIT} qui ne sortent que la nuit et ${N_CACHE} si bien camouflées qu’il faudra les chercher. Choisissez une région en haut ou sur la carte, ou touchez directement une pièce de papier.</p>`;
  const chips = el('div', { class: 'chips' });
  if (!r) for (const g of REGIONS) {                                           // vue d'ensemble : une pastille par région, avec sa progression
    const n = ofRegion(g.id).length, f = has(ofRegion(g.id).map((x) => x.id));
    const b = el('button', { class: 'chip' + (f === n ? ' found' : ''), title: g.lieu }, `<span class="pip" style="background:${REGION_COL[g.id]}"></span>${esc(TAB_SHORT[g.id] === 'Est' ? 'Forêt de l’Est' : g.nom)} <small>${f}/${n}</small>`);
    b.onclick = () => goRegion(g.id);
    chips.appendChild(b);
  }
  else for (const s of list) {
    const hid = hiddenNow(s), label = hid ? 'Espèce cachée' : (s.nuit && !found.has(s.id) ? '☾ ' : '') + s.nom;
    const b = el('button', { class: 'chip' + (found.has(s.id) ? ' found' : '') + (hid ? ' secret' : ''), title: hid ? 'Touchez pour un indice' : s.latin }, `<span class="pip" style="background:${REGION_COL[s.region]}"></span>${hid ? '? ' : ''}${esc(label)}`);
    b.onclick = () => tryOpen(s.id);
    chips.appendChild(b);
  }
  card.appendChild(chips);
  if (r && QUIZ[r.id]) card.appendChild(quizRow(r.id));
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  for (const b of tabs.children) b.setAttribute('aria-pressed', String((b.dataset.region || null) === state.region));
  for (const d of document.querySelectorAll('#map .dot')) d.classList.toggle('on', d.dataset.region === state.region);
}

function goRegion(id) {
  id = id || null;
  closeFiche(false);
  state.region = id;
  if (!id) setGoal({ ...cam.OVERVIEW });
  else { const r = REG[id]; setGoal({ x: r.x, z: r.z + 2, y: 1.5, dist: narrow() ? 60 : 50, pitch: 47, azim: 0 }); }
  renderRegionCard();
  hintIdle();
  if (id) track('region_vue', { region: id });
}

// ---- la fiche d'une espèce ---------------------------------------------------------------------------------------------
const fiche = $('#fiche');
// de vraies photos : observations iNaturalist et médiathèque Wikimedia Commons (liens externes)
function photoLinks(sp) {
  const q = sp.type === 'paysage' ? 'Tsingy de Bemaraha' : sp.latin, e = encodeURIComponent(q);
  const commons = `<a class="btn" target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=${e}">Wikimedia ↗</a>`;
  return sp.type === 'paysage' ? commons : `<a class="btn" target="_blank" rel="noopener" href="https://www.inaturalist.org/taxa/search?q=${e}">iNaturalist ↗</a>` + commons;
}
// les sources de la fiche : un rabat replié en bas de la fiche, chaque page s'ouvre dans un nouvel onglet
function sourceList(sp) {
  const list = SOURCES[sp.id] || [];
  if (!list.length) return '';
  const items = list.map(([t, u]) => `<li><a target="_blank" rel="noopener" href="${esc(u)}">${esc(t)} ↗</a></li>`).join('');
  return `<details class="sources"><summary><span class="label">Sources</span><span class="n">${list.length}</span></summary><ol>${items}</ol></details>`;
}
// depuis une liste (pastilles, carnet, précédent / suivant) : un caché donne un indice, un nocturne attend la nuit
function tryOpen(id) {
  const sp = SP[id];
  if (hiddenNow(sp)) { if (state.region !== sp.region) goRegion(sp.region); toast(`Indice : ${sp.indice}`, 6000, 'i-info'); return; }
  if (sp.nuit && !isNight && !found.has(id)) {
    if (state.region !== sp.region) goRegion(sp.region);
    toast(`Cet animal ne sort qu’à la nuit tombée : passez en mode Nuit en haut de l’écran.`, 4200, 'moon'); return;
  }
  openSpecies(id, true);
}
function openSpecies(id, fly = true) {
  const sp = SP[id], f = featured[id];
  if (!sp || !f) return;
  const first = !found.has(id), wasHidden = hiddenNow(sp);
  found.add(id); save(); updateCount();
  state.species = id;
  if (state.region !== sp.region) { state.region = sp.region; }
  renderRegionCard();
  const st = STATUTS[sp.statut], list = SPECIES.filter((s) => s.region === sp.region), i = list.indexOf(sp);
  fiche.innerHTML = `
    <button class="btn close" aria-label="Fermer la fiche"><img src="assets/i-close.webp" alt=""></button>
    <div class="label kicker" style="color:${REGION_COL[sp.region]}">${esc(REG[sp.region].nom)} · ${sp.type}</div>
    <h3 id="ficheTitle">${esc(sp.nom)}</h3>
    <div class="latin">${esc(sp.latin)}</div>
    ${sp.malgache ? `<div class="mg">En malgache : <b>${esc(sp.malgache)}</b></div>` : ''}
    <div class="fbody"><div class="fa">
    <div class="plate${ILLU[sp.id] ? ' illu' : ''}"><img alt="${esc(sp.nom)} en papier découpé" src="${picOf(sp)}"><div class="seal" style="background:${st.color}" title="${esc(st.label)}">${st.code}</div></div>
    <dl class="facts"><dt>Statut</dt><dd>${esc(st.label)}</dd><dt>Taille</dt><dd>${esc(sp.taille)}</dd>${sp.regime !== '—' ? `<dt>Régime</dt><dd>${esc(sp.regime)}</dd>` : ''}</dl>
    </div><div class="fb">
    <p>${esc(sp.texte)}</p>
    <div class="fact"><img class="flower" src="assets/hibiscus.webp" alt=""><span class="label">Le saviez-vous ?</span>${esc(sp.fait)}</div>
    <div class="photos" title="Photos de naturalistes et de photographes, ouvertes dans un nouvel onglet"><span class="label">En vrai</span>${photoLinks(sp)}</div>
    ${sourceList(sp)}
    </div></div>
    <div class="nav"><button class="arw" data-go="${list[(i - 1 + list.length) % list.length].id}"><img src="assets/arrow-left.webp" alt="">Précédent</button><button class="arw" data-go="${list[(i + 1) % list.length].id}">Suivant<img src="assets/arrow-right.webp" alt=""></button></div>`;
  fiche.querySelector('.close').onclick = () => { tourPause(true); closeFiche(true); };
  for (const b of fiche.querySelectorAll('[data-go]')) b.onclick = () => tryOpen(b.dataset.go);
  fiche.classList.remove('open'); void fiche.offsetWidth; fiche.classList.add('open'); fiche.scrollTop = 0;
  hint.hidden = true;
  if (fly) {
    const d = clamp(f.height * 3.2 + 14, 26, 46), mob = narrow();
    // le sujet reste visible à côté de la fiche : décalé à gauche (bureau) ou vers le haut (mobile)
    setGoal({ x: f.x + (mob ? 0 : d * 0.12), z: f.z + (mob ? d * 0.16 : 0.5), y: Math.min(f.height * 0.35, 3), dist: d, pitch: 44, azim: 0 });
    cam.focus = [f.x, Math.min(f.height * 0.3, 2.5), f.z];
  }
  if (!(sp.nuit && !isNight)) repop(f);                                       // un nocturne reste couché le jour
  if (id === 'indri') amb.indri(1);
  if (id === 'baleine') amb.whale(1);
  track('fiche_ouverte', { espece: id, region: sp.region, nouvelle: first, visite: !!tour });
  if (first) {
    amb.chime(wasHidden);
    track('espece_decouverte', { espece: id, region: sp.region, cachee: wasHidden, total: found.size });
    toast(wasHidden ? `Bien vu ! Espèce cachée trouvée : ${sp.nom} (${found.size}/${SPECIES.length})` : `Nouvelle découverte : ${sp.nom} (${found.size}/${SPECIES.length})`, 2600, found.size === SPECIES.length ? 'badge-star' : 'badge-check');
    const reg = sp.region;
    if (regionDone(reg)) later(() => { toast(`Région complète : ${REG[reg].nom} ! Le quiz de la région est débloqué.`, 4200, 'badge-star'); amb.chime(true); });
    checkMissions();
  }
}
function closeFiche(back = true) {
  if (!fiche.classList.contains('open')) return;
  fiche.classList.remove('open'); state.species = null; cam.focus = null; hint.hidden = false;
  if (back && state.region) { const r = REG[state.region]; setGoal({ x: r.x, z: r.z + 2, y: 1.5, dist: narrow() ? 60 : 50, pitch: 47 }); }
}
// la pièce se replie à plat puis se redresse : la réponse est du papier, pas un indicateur
function repop(f) {
  f.handles.forEach((h, i) => H.fold(h, false, i * 0.03));
  setTimeout(() => f.handles.forEach((h, i) => H.fold(h, true, i * 0.08)), 480);
}
let toastT = 0, toastEnd = 0, queueEnd = 0;
// un message après ceux déjà affichés (une découverte, puis une région complète, puis une mission…)
function later(fn, ms = 4400) { const now = performance.now(), at = Math.max(now, toastEnd, queueEnd); queueEnd = at + ms; setTimeout(fn, at - now + 200); }
function toast(msg, ms = 2600, icon = '') { toastEnd = performance.now() + ms; const t = $('#toast'); t.textContent = msg; if (icon) t.prepend(el('img', { src: `assets/${icon}.webp`, alt: '' })); t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }

// ---- missions, badges et quiz (progression gardée entre les visites) ---------------------------------------------------
const PKEY = 'mada-popup-progres-v1';
const prog = (() => { try { return { done: [], quiz: {}, tour: false, ...JSON.parse(localStorage.getItem(PKEY) || '{}') }; } catch { return { done: [], quiz: {}, tour: false }; } })();
const saveProg = () => { try { localStorage.setItem(PKEY, JSON.stringify(prog)); } catch { /* stockage indisponible */ } };
const ofRegion = (id) => SPECIES.filter((s) => s.region === id);
const regionDone = (id) => ofRegion(id).every((s) => found.has(s.id));
const has = (ids) => ids.filter((id) => found.has(id)).length;
const ids = (f) => SPECIES.filter(f).map((s) => s.id);
const LEMURS = ['indri', 'ayeaye', 'decken', 'microcebe', 'catta', 'lepilemur'];
const QUIZ_OK = () => REGIONS.filter((r) => prog.quiz[r.id] === QUIZ[r.id].length).length;
// chaque mission : [fait, objectif] ; l'image du badge viendra de assets/badges/<id>.webp quand elle existera
const MISSIONS = [
  { id: 'premiers-pas', nom: 'Premiers pas', desc: 'Découvrir 5 espèces', p: () => [found.size, 5] },
  { id: 'lemuriens', nom: 'Ami des lémuriens', desc: 'Rencontrer les 6 lémuriens', p: () => [has(LEMURS), LEMURS.length] },
  { id: 'nuit', nom: 'Œil de nuit', desc: 'Observer toutes les espèces nocturnes', p: () => [has(ids((s) => s.nuit)), N_NUIT] },
  { id: 'caches', nom: 'Œil de lynx', desc: 'Trouver toutes les espèces cachées', p: () => [has(ids((s) => s.cache)), N_CACHE] },
  { id: 'botaniste', nom: 'Botaniste', desc: 'Découvrir toutes les plantes', p: () => { const f = ids((s) => s.type === 'flore'); return [has(f), f.length]; } },
  { id: 'gardien', nom: 'Gardien de l’île', desc: 'Rencontrer les espèces en danger critique', p: () => { const f = ids((s) => s.statut === 'CR'); return [has(f), f.length]; } },
  { id: 'lagon', nom: 'Cap sur le lagon', desc: 'Explorer toute la côte et le lagon', p: () => [has(ids((s) => s.region === 'lagon')), ofRegion('lagon').length] },
  { id: 'hautes-terres', nom: 'Au pays du riz', desc: 'Explorer toutes les Hautes Terres', p: () => [has(ids((s) => s.region === 'hautes')), ofRegion('hautes').length] },
  { id: 'explorateur', nom: 'Grand explorateur', desc: 'Compléter les six régions', p: () => [REGIONS.filter((r) => regionDone(r.id)).length, REGIONS.length] },
  { id: 'bon-eleve', nom: 'Bon élève', desc: 'Réussir un quiz sans faute', p: () => [Math.min(1, QUIZ_OK()), 1] },
  { id: 'savant', nom: 'Savant', desc: 'Réussir les six quiz sans faute', p: () => [QUIZ_OK(), REGIONS.length] },
  { id: 'guide', nom: 'Suivez le guide', desc: 'Suivre la visite guidée jusqu’au bout', p: () => [prog.tour ? 1 : 0, 1] },
  { id: 'carnet-complet', nom: 'Carnet complet', desc: 'Découvrir toutes les espèces', p: () => [found.size, SPECIES.length] },
];
const BADGE_ART = new Set(['premiers-pas', 'lemuriens', 'nuit', 'caches', 'botaniste', 'gardien', 'lagon', 'explorateur', 'bon-eleve', 'savant', 'guide', 'carnet-complet']);                                                 // badges illustrés disponibles dans assets/badges/
const badgeSrc = (m) => (BADGE_ART.has(m.id) ? `assets/badges/${m.id}.webp` : m.id === 'carnet-complet' || m.id === 'savant' || m.id === 'explorateur' ? 'assets/badge-star.webp' : 'assets/badge-check.webp');
const missionOk = (m) => { const [a, b] = m.p(); return a >= b; };
function checkMissions() {
  for (const m of MISSIONS) if (!prog.done.includes(m.id) && missionOk(m)) {
    prog.done.push(m.id); saveProg(); track('mission_reussie', { mission: m.id, total: prog.done.length });
    later(() => { toast(`Mission accomplie : ${m.nom} !`, 3800, BADGE_ART.has(m.id) ? `badges/${m.id}` : 'badge-star'); amb.chime(true); });
  }
}

for (const m of MISSIONS) if (!prog.done.includes(m.id) && missionOk(m)) prog.done.push(m.id);   // déjà acquis avant cette version : sans fanfare
saveProg();

// le quiz d'une région : trois questions tirées des fiches, débloqué quand toutes ses espèces sont dans le carnet
function quizRow(id) {
  const row = el('div', { class: 'quizRow' }), n = ofRegion(id).length, f = has(ofRegion(id).map((s) => s.id)), best = prog.quiz[id];
  const open = f === n;
  row.innerHTML = `<button class="btn${open ? ' primary' : ''}"${open ? '' : ' disabled'}>Quiz de la région</button><span>${best === QUIZ[id].length ? '<img src="assets/badge-check.webp" alt=""> Tampon obtenu' : best != null ? `Meilleur score : ${best}/${QUIZ[id].length}` : open ? 'Trois questions sur ce milieu' : `Débloqué à ${n}/${n} espèces (${f}/${n})`}</span>`;
  row.querySelector('button').onclick = () => openQuiz(id);
  return row;
}
const quizBox = el('div', { id: 'quiz', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'quizTitle' }, '<div class="sheet panel" id="quizSheet"></div>');
document.body.appendChild(quizBox);
quizBox.addEventListener('click', (e) => { if (e.target === quizBox) closeQuiz(); });
const closeQuiz = () => quizBox.classList.remove('open');
function openQuiz(id) {
  tourPause(true); closeCarnet();
  const qs = QUIZ[id], sheet = $('#quizSheet'), order = qs.map((q) => [...q.choix.keys()].sort(() => Math.random() - 0.5));
  let i = 0, score = 0;
  track('quiz_demarre', { region: id });
  const head = () => `<button class="btn close" aria-label="Fermer le quiz"><img src="assets/i-close.webp" alt=""></button><div class="label" style="color:${REGION_COL[id]}">Quiz · ${esc(REG[id].nom)}</div>`;
  const wire = () => { sheet.querySelector('.close').onclick = closeQuiz; };
  const ask = () => {
    const q = qs[i];
    sheet.innerHTML = `${head()}<h3 id="quizTitle">Question ${i + 1} sur ${qs.length}</h3><p class="q">${esc(q.q)}</p><div class="choix">${order[i].map((k) => `<button class="btn" data-k="${k}">${esc(q.choix[k])}</button>`).join('')}</div><div class="verdict" aria-live="polite"></div>`;
    wire();
    for (const b of sheet.querySelectorAll('[data-k]')) b.onclick = () => {
      const k = +b.dataset.k, good = k === q.ok;
      if (good) score++;
      for (const c of sheet.querySelectorAll('[data-k]')) { c.disabled = true; if (+c.dataset.k === q.ok) c.classList.add('ok'); else if (c === b) c.classList.add('ko'); }
      const v = sheet.querySelector('.verdict');
      v.innerHTML = `<span>${good ? 'Bonne réponse !' : `Raté : c’était « ${esc(q.choix[q.ok])} ».`}</span><button class="btn primary">${i + 1 < qs.length ? 'Question suivante' : 'Voir le résultat'}</button>`;
      if (good) amb.chime(false);
      v.querySelector('button').onclick = () => { i++; if (i < qs.length) ask(); else end(); };
      v.querySelector('button').focus();
    };
    sheet.querySelector('[data-k]').focus();
  };
  const end = () => {
    const perfect = score === qs.length;
    prog.quiz[id] = Math.max(prog.quiz[id] ?? 0, score); saveProg();
    track('quiz_termine', { region: id, score });
    sheet.innerHTML = `${head()}<h3 id="quizTitle">${perfect ? 'Sans faute !' : `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${qs.length}`}</h3>
      <div class="stamp${perfect ? ' on' : ''}" style="--c:${REGION_COL[id]}"><img src="assets/${perfect ? 'badge-star' : 'badge-check'}.webp" alt=""><span>${esc(REG[id].nom)}</span></div>
      <p class="q">${perfect ? 'Le tampon de la région est collé dans votre carnet.' : 'Relisez les fiches de la région, puis retentez votre chance pour obtenir le tampon.'}</p>
      <div class="choix row"><button class="btn" id="quizAgain">Recommencer</button><button class="btn primary" id="quizDone">Fermer</button></div>`;
    wire();
    sheet.querySelector('#quizAgain').onclick = () => openQuiz(id);
    sheet.querySelector('#quizDone').onclick = closeQuiz;
    if (perfect) amb.chime(true);
    renderRegionCard(); checkMissions();
  };
  ask();
  quizBox.classList.add('open');
}

// ---- le carnet -----------------------------------------------------------------------------------------------------
function openCarnet(page = 'especes') {
  const s = $('#carnetSheet'), nDone = MISSIONS.filter(missionOk).length;
  s.innerHTML = `<button class="btn" style="float:right" id="carnetClose">Fermer</button>
    <div class="carnet-head"><img class="beach" src="assets/beach.webp" alt=""><div><div class="label">Mon carnet de terrain</div><h2 id="carnetTitle">${found.size} espèce${found.size > 1 ? 's' : ''} découverte${found.size > 1 ? 's' : ''} sur ${SPECIES.length}</h2></div>${found.size === SPECIES.length ? '<img class="star" src="assets/badge-star.webp" alt="Carnet complet">' : ''}</div>
    <div class="prog"><i style="width:${(found.size / SPECIES.length) * 100}%"></i></div>
    <div class="ctabs" role="tablist"><button class="btn" role="tab" data-p="especes" aria-pressed="${page === 'especes'}">Espèces</button><button class="btn" role="tab" data-p="missions" aria-pressed="${page === 'missions'}">Missions · ${nDone}/${MISSIONS.length}</button></div>
    <div class="cols"${page === 'especes' ? '' : ' hidden'}></div><div class="missions"${page === 'missions' ? '' : ' hidden'}></div>
    <div class="carnet-foot"><span style="font-style:italic;font-size:.9rem">${page === 'missions' ? 'Réussissez les missions pour gagner des badges, et les quiz pour obtenir le tampon de chaque région.' : found.size === SPECIES.length ? 'Bravo, le carnet est complet ! Misaotra betsaka !' : 'Les silhouettes grisées restent à découvrir : certaines attendent la nuit, d’autres se cachent dans le décor.'}</span>
    <button class="btn" id="carnetReset">Effacer le carnet</button></div>`;
  const cols = s.querySelector('.cols');
  for (const r of REGIONS) {
    const col = el('div'), stamp = prog.quiz[r.id] === QUIZ[r.id].length;
    col.appendChild(el('h4', { style: `color:${REGION_COL[r.id]}` }, esc(r.nom) + (stamp ? ' <img class="tampon" src="assets/badge-check.webp" alt="Quiz réussi" title="Quiz réussi">' : '')));
    for (const sp of ofRegion(r.id)) {
      const on = found.has(sp.id), nm = on ? esc(sp.nom) : sp.cache ? 'Espèce cachée' : sp.nuit ? '☾ À voir de nuit' : 'À découvrir…';
      const sub = on ? esc(sp.latin) : sp.cache ? esc(sp.indice) : esc(sp.type);
      const b = el('button', { class: 'entry' + (on ? '' : ' blind') + (!on && sp.cache ? ' secret' : '') }, `<img alt="" src="${picOf(sp)}">${on ? '<img class="ok" src="assets/badge-check.webp" alt="">' : ''}<span class="nm">${nm}<small>${sub}</small></span>`);
      b.onclick = () => { closeCarnet(); tryOpen(sp.id); };
      col.appendChild(b);
    }
    cols.appendChild(col);
  }
  const ms = s.querySelector('.missions');
  for (const m of MISSIONS) {
    const [a, b] = m.p(), ok = a >= b;
    ms.appendChild(el('div', { class: 'mission' + (ok ? ' ok' : '') }, `<img src="${badgeSrc(m)}" alt=""><div><b>${esc(m.nom)}</b><small>${esc(m.desc)}</small><span class="mbar"><i style="width:${Math.min(1, a / b) * 100}%"></i></span></div><span class="mn">${Math.min(a, b)}/${b}</span>`));
  }
  const stamps = el('div', { class: 'stamps' }, '<span class="label">Tampons des quiz</span>');
  for (const r of REGIONS) {
    const sc = prog.quiz[r.id], ok = sc === QUIZ[r.id].length, open = regionDone(r.id);
    const b = el('button', { class: 'stamp' + (ok ? ' on' : ''), style: `--c:${REGION_COL[r.id]}`, title: open ? 'Faire le quiz' : 'Complétez la région pour débloquer son quiz' }, `<img src="assets/${ok ? 'badge-star' : 'badge-check'}.webp" alt=""><span>${esc(TAB_SHORT[r.id])}</span><small>${ok ? 'Réussi' : sc != null ? `${sc}/${QUIZ[r.id].length}` : open ? 'À faire' : 'Verrouillé'}</small>`);
    b.disabled = !open; b.onclick = () => openQuiz(r.id);
    stamps.appendChild(b);
  }
  ms.appendChild(stamps);
  for (const t of s.querySelectorAll('.ctabs [data-p]')) t.onclick = () => { openCarnet(t.dataset.p); s.querySelector(`[data-p="${t.dataset.p}"]`).focus(); };
  s.querySelector('#carnetClose').onclick = closeCarnet;
  s.querySelector('#carnetReset').onclick = () => { if (!confirm('Effacer toutes les découvertes, missions et tampons ?')) return; found.clear(); save(); prog.done = []; prog.quiz = {}; prog.tour = false; saveProg(); updateCount(); renderRegionCard(); openCarnet(page); };
  if (!$('#carnet').classList.contains('open')) { $('#carnet').classList.add('open'); s.querySelector('#carnetClose').focus(); track('carnet_ouvert', { trouvees: found.size }); }
}
const closeCarnet = () => $('#carnet').classList.remove('open');
$('#carnetBtn').onclick = () => openCarnet();
$('#carnet').addEventListener('click', (e) => { if (e.target.id === 'carnet') closeCarnet(); });

// ---- l'heure du jour ------------------------------------------------------------------------------------------------
const MOODS = [['day', 'Jour', 0, 'sun'], ['golden', 'Couchant', 0.2, 'sunset'], ['night', 'Nuit', 1, 'moon']];
let moodI = 0, moodNow = 'day', moodAnim = 0;
function setMood(i) {
  const from = moodNow; moodI = i; const [to, label, night, icon] = MOODS[moodI];
  $('#moodBtn').innerHTML = `<img class="ico" src="assets/${icon}.webp" alt=""><span class="tx">${label}</span>`; $('#moodBtn').setAttribute('aria-label', label); moodNow = to; setNightLife(night);
  cancelAnimationFrame(moodAnim); const t0 = performance.now();
  const stepMood = (now) => { const k = Math.min(1, (now - t0) / 1600); H.mixMood(from, to, k * k * (3 - 2 * k)); if (k < 1) moodAnim = requestAnimationFrame(stepMood); };
  moodAnim = requestAnimationFrame(stepMood);
  applyNight(to === 'night');
  track('ambiance', { ambiance: to });
  if (to === 'night') toast('La nuit tombe : l’aye-aye, le microcèbe, le lépilémur et le crabe fantôme se réveillent. Tendez l’oreille…', 4200);
}
$('#moodBtn').onclick = () => setMood((moodI + 1) % MOODS.length);
// les nocturnes se lèvent un à un à la tombée de la nuit, et se recouchent au matin
let sleepT = 0;
function applyNight(on, silent = false) {
  if (on === isNight && !silent) return;
  isNight = on; amb.set({ night: on });
  let i = 0;
  clearTimeout(sleepT);
  for (const sp of SPECIES) if (sp.nuit) for (const h of featured[sp.id].handles) {
    if (on) h.group.visible = true;
    if (silent) { h.onStart = null; h.set(on ? 1 : 0, 0); } else H.fold(h, on, on ? 0.9 + i * 0.45 : i * 0.12);
    i++;
  }
  // le jour, une fois couchés à plat, ils disparaissent : rien ne trahit leur cachette
  if (!on) sleepT = setTimeout(() => { if (!isNight) for (const sp of SPECIES) if (sp.nuit) for (const h of featured[sp.id].handles) h.group.visible = false; }, silent ? 0 : 2200);
  if (hover && SP[hover].nuit && !on) setHover(null);
  renderRegionCard();
}

// ---- sélection des pièces, survol, glisser, zoom ---------------------------------------------------------------------
const pickables = [];
for (const id in featured) for (const h of featured[id].handles) h.group.traverse((o) => { if (o.isMesh) { o.userData.speciesId = id; pickables.push(o); } });
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(cx, cy) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, H.camera);
  for (const hit of ray.intersectObjects(pickables, false)) {
    const id = hit.object.userData.speciesId;
    if (SP[id].nuit && !isNight) continue;                                     // couché à plat, il dort
    return id;
  }
  // les petites pièces (microcèbe, serpent…) : une tolérance de quelques pixels autour de leur centre
  let best = null, bd = 26;
  const v = new THREE.Vector3();
  for (const id in featured) {
    const f = featured[id]; if (SP[id].nuit && !isNight) continue;
    v.set(f.x, Math.min(f.height * 0.45, 2.5), f.z).project(H.camera);
    const d = Math.hypot((v.x + 1) / 2 * r.width + r.left - cx, (1 - v.y) / 2 * r.height + r.top - cy);
    if (v.z < 1 && d < bd) { bd = d; best = id; }
  }
  return best;
}
let hover = null;
function setHover(id) {
  if (id && hiddenNow(SP[id])) id = null;                                      // un caché ne se trahit pas au survol
  if (id === hover) return;
  if (hover) for (const h of featured[hover].handles) h.set(1);
  hover = id;
  if (hover) for (const h of featured[hover].handles) h.set(0.9);           // la pièce s'incline doucement vers l'arrière
  canvas.classList.toggle('hot', !!id);
  if (id) showHint(`<b>${esc(SP[id].nom)}</b><br>touchez pour ouvrir la fiche`); else hintIdle();
}
const hint = $('#hint');
function showHint(html) { hint.innerHTML = html; hint.style.opacity = 1; }
function hintIdle() { hint.innerHTML = state.region ? 'Touchez une pièce de papier pour la découvrir' : 'Choisissez une région ou touchez une pièce'; hint.style.opacity = 0.85; }

const pointers = new Map();
let drag = null, pinch0 = 0, moveRaf = 0, lastMove = null;
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0 };
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); drag = null; }
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (p) {
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch0) zoomBy(pinch0 / d); pinch0 = d; return;
    }
    if (drag) {
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.moved > 5) {
        canvas.classList.add('dragging');
        const s = cam.cur.dist * 0.0016 * (900 / Math.max(500, innerHeight));
        const nx = cam.goal.x - dx * s, nz = cam.goal.z - dy * s * 1.25;
        cam.focus = null; setGoal({ x: nx, z: nz }); cam.cur.x += (cam.goal.x - cam.cur.x) * 0.6; cam.cur.z += (cam.goal.z - cam.cur.z) * 0.6;
      }
    }
    return;
  }
  lastMove = e;                                                                // survol (souris) : une fois par image
  if (!moveRaf) moveRaf = requestAnimationFrame(() => { moveRaf = 0; if (lastMove && !pointers.size) setHover(pick(lastMove.clientX, lastMove.clientY)); });
});
const endPointer = (e) => {
  const wasDrag = drag && drag.moved > 5, single = pointers.size === 1;
  pointers.delete(e.pointerId); canvas.classList.remove('dragging');
  if (pointers.size < 2) pinch0 = 0;
  if (single && drag && !wasDrag && e.type === 'pointerup') { const id = pick(e.clientX, e.clientY); if (id) { setHover(null); openSpecies(id, true); } }
  if (!pointers.size) drag = null;
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('pointerleave', () => { if (!pointers.size) setHover(null); });
function zoomBy(k) {
  const d = clamp(cam.goal.dist * k, 22, 160);
  setGoal({ dist: d, pitch: 43 + 11 * clamp((d - 22) / 124, 0, 1) });
}
canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input,textarea')) return;
  if (e.key === 'Escape' && tour) { tourStop(); return; }
  if (e.key === 'Escape') { if (quizBox.classList.contains('open')) closeQuiz(); else if ($('#carnet').classList.contains('open')) closeCarnet(); else closeFiche(true); return; }
  const step = cam.goal.dist * 0.08;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[e.key] && document.activeElement === document.body) { e.preventDefault(); setGoal({ x: cam.goal.x + moves[e.key][0], z: cam.goal.z + moves[e.key][1] }); }
  if (e.key === '+' || e.key === '=') zoomBy(0.85);
  if (e.key === '-') zoomBy(1.18);
  const n = Number(e.key); if (n >= 0 && n <= REGIONS.length && e.key !== ' ' && document.activeElement === document.body) goRegion(n ? REGIONS[n - 1].id : null);
});

// ---- ouvrir le livre -------------------------------------------------------------------------------------------------
const Q = new URLSearchParams(location.search);
let coverMood = Q.has('night') ? 2 : (new Date().getHours() >= 19 || new Date().getHours() < 6) ? 2 : 0;
function paintCoverMood() {
  for (const b of document.querySelectorAll('.coverMood button')) b.setAttribute('aria-pressed', String(+b.dataset.m === coverMood));
  $('.book')?.classList.toggle('nuit', coverMood === 2);
}
for (const b of document.querySelectorAll('.coverMood button')) b.onclick = () => { coverMood = +b.dataset.m; paintCoverMood(); };
function openBook() {
  if (!$('#cover') || $('#cover').classList.contains('gone')) return;
  $('#cover').classList.add('gone');
  track('livre_ouvert', { ambiance: MOODS[coverMood][0] });
  if (coverMood !== moodI) setMood(coverMood);
  for (const id of ['#top', '#regionCard', '#mapCard', '#hint']) $(id).hidden = false;
  syncTop();
  renderRegionCard(); hintIdle();
  amb.start(); H.sound.unlock();
  H.setOpen(true);                                                             // tout le monde se déplie, du premier plan au fond
  applyNight(isNight, true);                                                   // …sauf les nocturnes, qui dorment encore
  setTimeout(() => $('#cover').remove(), 1000);
}
openBtn.onclick = openBook;
openBtn.focus();
paintCoverMood();
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { if (!$('#cover')) amb.start(); }, { capture: true });
if (Q.has('open')) openBook();
if (Q.get('region')) goRegion(Q.get('region'));
if (Q.get('species')) setTimeout(() => openSpecies(Q.get('species'), true), 50);
// le fond sonore suit le milieu que l'on regarde (même en glissant librement sur la page)
setInterval(() => {
  const c = cam.cur; let best = null, bd = 24;
  for (const r of REGIONS) { const d = Math.hypot(c.x - r.x, c.z - 2 - r.z); if (d < bd) { bd = d; best = r.id; } }
  amb.set({ region: c.dist < 90 ? best : null });
}, 700);
// ---- la visite guidée : région par région, chaque pièce se relève et sa fiche s'ouvre toute seule ------------------
const STEPS = REGIONS.flatMap((r) => [{ region: r.id }, ...SPECIES.filter((s) => s.region === r.id && !s.nuit).map((s) => ({ sp: s })),
  ...SPECIES.filter((s) => s.region === r.id && s.nuit).map((s) => ({ sp: s }))]);
let tour = null;
const tourBar = $('#tourBar'), tourBtn = $('#tourBtn');
function tourStart() {
  closeCarnet(); amb.start();
  tour = { i: -1, paused: false, timer: 0, end: 0, left: 0, dur: 0, wasNight: isNight };
  tourBar.hidden = false; document.body.classList.add('touring'); tourBtn.setAttribute('aria-pressed', 'true'); tourBtn.firstElementChild.src = 'assets/i-close.webp'; tourBtn.lastElementChild.textContent = 'Stop';
  tourGo(0);
  track('visite_demarree');
}
function tourStop(done = false) {
  if (!tour) return;
  const etape = tour.i;
  clearTimeout(tour.timer); tour = null;
  tourBar.hidden = true; document.body.classList.remove('touring'); tourBtn.setAttribute('aria-pressed', 'false'); tourBtn.firstElementChild.src = 'assets/i-play.webp'; tourBtn.lastElementChild.textContent = 'Visite';
  if (isNight) setMood(0);
  track(done ? 'visite_terminee' : 'visite_arretee', { etape });
  if (done) { prog.tour = true; saveProg(); later(checkMissions, 5200); goRegion(null); toast(`Fin de la visite : ${found.size} espèces sur ${SPECIES.length} dans votre carnet. Veloma !`, 5000); }
}
function tourSchedule(ms) {
  clearTimeout(tour.timer); tour.dur = tour.dur || ms; tour.end = performance.now() + ms;
  const fill = $('#tourFill'), done = 1 - ms / tour.dur;
  fill.style.transition = 'none'; fill.style.width = `${done * 100}%`; void fill.offsetWidth;
  fill.style.transition = `width ${ms}ms linear`; fill.style.width = '100%';
  tour.timer = setTimeout(() => tourGo(tour.i + 1), ms);
}
function tourPause(p = !tour?.paused) {
  if (!tour || p === tour.paused) return;
  tour.paused = p; $('#tourPause').textContent = p ? '▶' : '❚❚'; $('#tourPause').setAttribute('aria-label', p ? 'Reprendre' : 'Pause');
  const fill = $('#tourFill');
  if (p) { clearTimeout(tour.timer); tour.left = Math.max(0, tour.end - performance.now()); fill.style.transition = 'none'; fill.style.width = `${(1 - tour.left / tour.dur) * 100}%`; }
  else { if (state.species === null && STEPS[tour.i]?.sp) { tourGo(tour.i); return; } tourSchedule(tour.left); }
}
function tourGo(i) {
  if (!tour) return;
  if (i >= STEPS.length) { tourStop(true); return; }
  tour.i = i; tour.dur = 0;
  if (tour.paused) tourPause(false);
  const st = STEPS[i], n = STEPS.slice(0, i + 1).filter((x) => x.sp).length, total = SPECIES.length;
  const what = $('#tourWhat');
  if (st.region) {
    if (isNight) setMood(0);
    goRegion(st.region);
    what.innerHTML = `<b>Visite guidée</b> · ${esc(REG[st.region].nom)}<small>On arrive dans un nouveau milieu…</small>`;
    tourSchedule(7000); return;
  }
  const sp = st.sp;
  let wait = 0;
  if (sp.nuit && !isNight) { closeFiche(false); setMood(2); wait = 2600; }                 // on attend que les nocturnes se lèvent
  what.innerHTML = `<b>${esc(sp.nom)}</b> · ${n}/${total}<small>${sp.cache ? 'Une espèce cachée, révélée par le guide' : sp.nuit ? 'Une espèce de la nuit' : esc(REG[sp.region].nom)}</small>`;
  const read = Math.min(20000, Math.max(11000, 6000 + (sp.texte.length + sp.fait.length) * 22));
  clearTimeout(tour.timer);
  tour.timer = setTimeout(() => { if (!tour || tour.i !== i) return; openSpecies(sp.id, true); tourSchedule(read); }, wait);
}
tourBtn.onclick = () => (tour ? tourStop() : tourStart());
$('#tourPause').onclick = () => tourPause();
$('#tourNext').onclick = () => tourGo(tour.i + 1);
$('#tourStop').onclick = () => tourStop();
canvas.addEventListener('pointerdown', () => tourPause(true));                 // on reprend la main : la visite attend
tabs.addEventListener('click', () => tourPause(true), true);                    // un onglet choisi à la main aussi
const coverTour = $('#coverTour');
coverTour.hidden = false;
coverTour.onclick = () => { openBook(); setTimeout(tourStart, 1800); };

window.__mada = { openQuiz, prog, checkMissions, tourStart, tourStop, tourGo,  H, cam, featured, goRegion, openSpecies, openCarnet, openBook, setMood, amb, found };
