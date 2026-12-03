// Auto-discovers photos dropped into src/content/* folders.
// Works locally and on any host (Vercel etc.) — Vite bundles them at build time.
// User simply drops jpg/png/webp files; site picks them up on next build.

const galleryModules = import.meta.glob(
  "/src/content/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const certificateModules = import.meta.glob(
  "/src/content/certificates/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

function sortedUrls(mods: Record<string, string>): string[] {
  return Object.keys(mods)
    .sort((a, b) => a.localeCompare(b, "ru", { numeric: true }))
    .map((k) => mods[k]);
}

export const userGalleryPhotos = sortedUrls(galleryModules);
export const userCertificates = sortedUrls(certificateModules);
