const rot13 = (s: string) =>
  s.replace(/[a-zA-Z]/g, (ch) => {
    const c = ch.charCodeAt(0) + 13;
    return String.fromCharCode((ch <= 'Z' ? 90 : 122) >= c ? c : c - 26);
  });

function decode(enc: string): { source?: string; title?: string } {
  let s = rot13(enc);
  for (const m of ['@$', '^^', '~@', '%?', '*~', '!!', '#&']) s = s.split(m).join('');
  const bytes = [...Buffer.from(s, 'base64')];
  if (bytes.some((b) => b < 3)) throw new Error('bad');
  const shifted = Buffer.from(bytes.map((b) => b - 3).reverse()).toString('utf8');
  return JSON.parse(Buffer.from(shifted, 'base64').toString('utf8'));
}

export async function extractVoe(url: string, depth = 0): Promise<{ url: string; title: string | null }> {
  const html = await (await fetch(url)).text();

  // neues Format
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      for (const v of JSON.parse(m[1])) {
        if (typeof v !== 'string') continue;
        try {
          const c = decode(v);
          if (c.source) return { url: c.source, title: c.title ?? null };
        } catch {}
      }
    } catch {}
  }

  // altes Format
  const legacy = html.match(/sources\s*=\s*\{[\s\S]*?['"]hls['"]\s*:\s*["']([^"']+)["']/);
  if (legacy) return { url: Buffer.from(legacy[1], 'base64').toString('utf8'), title: null };

  // JS-Redirect
  const redirect = html.match(/window\.location(?:\.href)?\s*=\s*['"](https?:\/\/[^'"]+)['"]/);
  if (redirect && depth < 4) return extractVoe(redirect[1], depth + 1);

  throw new Error('Video nicht gefunden');
}