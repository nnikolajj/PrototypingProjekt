import { error } from '@sveltejs/kit';
import { getCurrentProfile, canWatch } from '#lib/server/session.js';
import { isValidKey } from '#lib/server/keys.js';

const ALLOWED = /(^|\.)cloudwindow-route\.com$/;

export async function GET({ url, request, locals }) {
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
    error(400, 'Host nicht erlaubt');
  }

  const headers = new Headers({ Referer: 'https://voe.sx/' });
  const range = request.headers.get('range');
  if (range) headers.set('Range', range);

  const upstream = await fetch(target, { headers });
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