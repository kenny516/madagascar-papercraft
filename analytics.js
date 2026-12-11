// Mesure d'audience : PostHog (événements de découverte) et événements Vercel Web Analytics.
// Le script de pages vues Vercel est chargé dans index.html.
// Rien n'est chargé en local ni dans un aperçu hors de Vercel ; `track()` reste alors un simple no-op.
const POSTHOG_KEY = 'phc_vL9vL35mReuhpUzYBHSzJDezD8Ys3U9nfM38MNEfokQX';
const POSTHOG_HOST = 'https://eu.i.posthog.com';
const LIVE = /\.vercel\.app$/.test(location.hostname) || location.hostname === 'madagascar-papercraft.vercel.app';

if (LIVE) {
  // Vercel Web Analytics est chargé directement dans index.html (balises officielles).

  // PostHog : snippet officiel, en mémoire seulement (aucun cookie, aucun stockage local)
  /* eslint-disable */
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag onFeatureFlags identify setPersonProperties".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  /* eslint-enable */
  window.posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    persistence: 'memory',
    person_profiles: 'identified_only',
    capture_pageview: true,
    autocapture: false,
    disable_session_recording: true,
  });
  window.posthog.register({ site: 'madagascar-papercraft' });
}

// un événement de découverte, envoyé aux deux outils
export function track(name, props = {}) {
  if (!LIVE) return;
  try { window.posthog?.capture(name, props); } catch { /* bloqué par l'utilisateur */ }
  try { window.va?.('event', { name, data: props }); } catch { /* idem */ }
}
