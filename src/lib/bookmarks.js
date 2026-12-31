export function normalizeUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const input = value.trim();
  const candidate = input.startsWith('//')
    ? `https:${input}`
    : /^[a-z][a-z\d+.-]*:\/\//i.test(input)
      ? input
      : `https://${input}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

export function loadBookmarks(rawValue) {
  if (typeof rawValue !== 'string' || rawValue.trim() === '') {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.flatMap((bookmark) => {
      if (
        bookmark === null ||
        typeof bookmark !== 'object' ||
        typeof bookmark.url !== 'string' ||
        typeof bookmark.slug !== 'string' ||
        !/^mona-[0-9A-Za-z]{4}$/.test(bookmark.slug)
      ) {
        return [];
      }

      const url = normalizeUrl(bookmark.url);
      return url ? [{ url, slug: bookmark.slug }] : [];
    });
  } catch {
    return [];
  }
}

export function formatBookmark(bookmark) {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
