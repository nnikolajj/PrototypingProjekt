import { error } from '@sveltejs/kit';

const ALLOWED = /(^|\.)cloudwindow-route\.com$/;

export async function GET({ url, request }) {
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
    const proxy = (u) => '/api/hls?u=' + encodeURIComponent(new URL(u, target).href);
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