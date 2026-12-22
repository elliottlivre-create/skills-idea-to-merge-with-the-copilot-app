const slugPattern = /^mona-[0-9A-Za-z]{4}$/;
const schemePattern = /^[a-z][a-z\d+.-]*:/i;
const hostPortPattern = /^[^/:?#]+:\d+(?:[/?#]|$)/;

export function normalizeUrl(value) {
  if (typeof value !== 'string') return null;

  const input = value.trim();
  if (!input) return null;

  let candidate = input;
  if (input.startsWith('//')) {
    candidate = `https:${input}`;
  } else if (hostPortPattern.test(input)) {
    candidate = `https://${input}`;
  } else if (!schemePattern.test(input)) {
    candidate = `https://${input}`;
  }

  try {
    const url = new URL(candidate);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function formatBookmark({ url, slug }) {
  return `${url} :: ${slug}`;
}

export function parseStoredBookmarks(rawValue) {
  if (typeof rawValue !== 'string' || rawValue.trim() === '') return [];

  let parsed;
  try {
    parsed = JSON.parse(rawValue);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((entry) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return [];
    if (typeof entry.url !== 'string' || typeof entry.slug !== 'string' || !slugPattern.test(entry.slug)) return [];

    const url = normalizeUrl(entry.url);
    return url ? [{ url, slug: entry.slug }] : [];
  });
}
