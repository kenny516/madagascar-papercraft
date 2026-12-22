// La langue du livre : français (par défaut) ou anglais.
// Ordre de choix : ?lang=fr|en dans l'adresse, puis le choix gardé dans le navigateur, puis la langue du navigateur
// (français ou malgache : français ; toute autre langue : anglais).
// Les textes fixes de index.html portent leur traduction dans des attributs data-en, data-en-title, data-en-aria et
// data-en-alt ; les textes de app.js passent par L(fr, en), et le contenu des fiches par data.en.js.
const KEY = 'mada-popup-langue';
const OK = ['fr', 'en'];
const q = new URLSearchParams(location.search).get('lang');
const saved = (() => { try { return localStorage.getItem(KEY); } catch { return null; } })();
const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr';

export const LANG = OK.includes(q) ? q : OK.includes(saved) ? saved : /^(fr|mg)\b/i.test(nav) ? 'fr' : 'en';
if (OK.includes(q)) { try { localStorage.setItem(KEY, q); } catch { /* stockage indisponible */ } }

/** Le texte dans la langue du livre. */
export const L = (fr, en) => (LANG === 'en' ? en : fr);

/** Change de langue : la page se recharge (la progression est gardée), au même endroit si `params` le dit. */
export function switchLang(to, params = {}) {
  try { localStorage.setItem(KEY, to); } catch { /* stockage indisponible */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', to);
  for (const k of ['open', 'region', 'species', 'night']) u.searchParams.delete(k);
  for (const [k, v] of Object.entries(params)) if (v != null && v !== false) u.searchParams.set(k, v === true ? '' : v);
  location.assign(u.toString().replace(/=(?=&|$)/g, ''));
}

// textes fixes de la page
document.documentElement.lang = LANG;
if (LANG === 'en') {
  document.title = 'Madagascar pop-up book · wildlife and plants of the Red Island';
  document.querySelector('meta[name="description"]')?.setAttribute('content',
    'A pop-up paper book to discover the wildlife and plants of Madagascar: rainforest, Central Highlands, tsingy, baobabs, spiny forest, coast and lagoon.');
  for (const e of document.querySelectorAll('[data-en]')) e.textContent = e.dataset.en;
  for (const e of document.querySelectorAll('[data-en-title]')) e.title = e.dataset.enTitle;
  for (const e of document.querySelectorAll('[data-en-aria]')) e.setAttribute('aria-label', e.dataset.enAria);
  for (const e of document.querySelectorAll('[data-en-alt]')) e.alt = e.dataset.enAlt;
}
