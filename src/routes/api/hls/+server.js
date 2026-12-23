import { error, redirect } from '@sveltejs/kit';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';
import { isValidKey } from '#lib/server/keys.js';

// Erlaubte CDN-Domains von VOE (nur diese darf der Proxy abrufen).
const ALLOWED = /(^|\.)(cloudwindow-route|latencywriter-uplink)\.com$/;

/** Maximale Anzahl Weiterleitungen (Wiederholungen) bei einem Fehler von VOE. */
const MAX_HOPS = 10;

export async function GET({ url, request, locals }) {
  const hop = Math.min(Math.max(Number(url.searchParams.get('r')) || 0, 0), MAX_HOPS);

  // Zugriff nur mit gültigem Stream-Schlüssel (externe Player) oder als eingeloggter Friend/Admin
  const key = url.searchParams.get('key');
  if (key) {
    if (!(await isValidKey(key))) error(403, 'Ungültiger Schlüssel');
  } else {
    const profile = await getCurrentProfile(locals);
    if (!profile || !canWatch(profile.role)) error(403, 'Kein Zugriff');
  }

  let target;
  try {
    target = new URL(url.searchParams.get('u') ?? '');
  } catch {
    error(400, 'ungültige URL');
  }
  if (target.protocol !== 'https:' || !ALLOWED.test(target.hostname)) {
    error(400, `Host nicht erlaubt: ${target.hostname}`);
  }

  const headers = new Headers({ Referer: 'https://voe.sx/' });
  const range = request.headers.get('range');
  if (range) headers.set('Range', range);

  // VOE lehnt manche Abrufe von Cloudflare zufällig mit 403 ab (wechselnde Server-IP).
  // Wiederholungen innerhalb derselben Anfrage laufen über dieselbe IP und helfen nicht.
  // Deshalb leiten wir bei 403/5xx auf uns selbst weiter: Jede neue Anfrage kann über eine
  // andere IP laufen. Player wie VLC oder Jarvis folgen der Weiterleitung automatisch.
  /** @type {Response | undefined} */
  let upstream;
  try {
    upstream = await fetch(target, { headers });
  } catch {
    upstream = undefined;
  }
  if (!upstream || upstream.status === 403 || upstream.status >= 500) {
    await upstream?.body?.cancel();
    if (hop < MAX_HOPS) {
      const next = new URL(url);
      next.searchParams.set('r', String(hop + 1));
      redirect(307, next.pathname + next.search);
    }
  }
  if (!upstream) error(502, 'Upstream nicht erreichbar');
  if (!upstream.ok) error(upstream.status, 'Upstream-Fehler');

  const type = upstream.headers.get('content-type') ?? '';
  const isPlaylist = target.pathname.endsWith('.m3u8') || type.includes('mpegurl');

  if (isPlaylist) {
    /** @param {string} u */
    const proxy = (u) =>
      '/api/hls?u=' + encodeURIComponent(new URL(u, target).href) + (key ? '&key=' + encodeURIComponent(key) : '');
    const text = await upstream.text();
    const out = text
      .split('\n')
      .map((line) => {
        const l = line.trim();
        if (!l) return line;
        if (l.startsWith('#')) return line.replace(/URI="([^"]+)"/g, (_, u) => `URI="${proxy(u)}"`);
        return proxy(l);
      })
      .join('\n');
    return new Response(out, {
      headers: { 'content-type': 'application/vnd.apple.mpegurl', 'cache-control': 'no-store' }
    });
  }

  const h = new Headers({ 'content-type': type || 'application/octet-stream', 'cache-control': 'no-store' });
  for (const k of ['content-length', 'content-range', 'accept-ranges']) {
    const v = upstream.headers.get(k);
    if (v) h.set(k, v);
  }
  return new Response(upstream.body, { status: upstream.status, headers: h });
}