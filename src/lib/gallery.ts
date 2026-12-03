export type GalleryCategory = "all" | "wedding" | "anniversary" | "corporate" | "private";

export function getNextGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex + 1) % total;
}

export function getPrevGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex - 1 + total) % total;
}

export function getVisiblePhotosCount(
  expanded: boolean,
  total: number,
  initialLimit: number,
): number {
  if (total <= 0) return 0;
  return expanded ? total : Math.min(total, initialLimit);
}

const PREFERRED_PREFIXES = ["/q15.", "/q21.", "/08.", "/q23.", "/q22.", "/q24.", "/q25.", "/q12."];

export function orderGalleryPhotos(urls: string[]): string[] {
  const rank = (url: string): number => {
    const idx = PREFERRED_PREFIXES.findIndex((prefix) => url.includes(prefix));
    return idx === -1 ? PREFERRED_PREFIXES.length : idx;
  };

  return [...urls].sort((a, b) => {
    const diff = rank(a) - rank(b);
    return diff !== 0 ? diff : a.localeCompare(b, "ru", { numeric: true });
  });
}
