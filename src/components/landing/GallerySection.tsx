import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { userGalleryPhotos } from "@/lib/content-photos";
import { getGalleryPhotoMeta } from "@/lib/events-content";
import {
  getNextGalleryIndex,
  getPrevGalleryIndex,
  getVisiblePhotosCount,
  orderGalleryPhotos,
  type GalleryCategory,
} from "@/lib/gallery";

const INITIAL_VISIBLE = 9;

const CATEGORY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "Все события" },
  { id: "wedding", label: "Свадьбы" },
  { id: "anniversary", label: "Юбилеи" },
  { id: "corporate", label: "Корпоративы" },
  { id: "private", label: "Частные и выпускные" },
];

export function GallerySection() {
  const allPhotos = orderGalleryPhotos(userGalleryPhotos);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeCategory === "all"
      ? allPhotos
      : allPhotos.filter((src, idx) => getGalleryPhotoMeta(src, idx).category === activeCategory);

  const visibleCount = getVisiblePhotosCount(expanded, filteredPhotos.length, INITIAL_VISIBLE);
  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = filteredPhotos.length > INITIAL_VISIBLE;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : getNextGalleryIndex(prev, filteredPhotos.length),
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : getPrevGalleryIndex(prev, filteredPhotos.length),
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filteredPhotos.length]);

  if (allPhotos.length === 0) return null;

  const activePhotoUrl = activeIndex !== null ? filteredPhotos[activeIndex] : null;
  const activeMeta =
    activePhotoUrl && activeIndex !== null
      ? getGalleryPhotoMeta(activePhotoUrl, activeIndex)
      : null;

  return (
    <section
      id="gallery"
      className="border-t border-line bg-night-800/55 py-20 text-snow lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Портфолио</p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold leading-[1.08] text-snow md:text-5xl">
              Живые кадры <span className="italic font-medium text-lantern-300">с мероприятий</span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-silver">
              Реальные фотографии со свадеб, юбилеев и корпоративов в Москве и Подмосковье в
              естественных пропорциях кадра.
            </p>
          </div>

          <p className="text-sm text-silver tabular-nums">
            Показано {visiblePhotos.length} из {filteredPhotos.length}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Фильтр фотографий по форматам"
          className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-b border-line"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const selected = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveCategory(filter.id);
                  setExpanded(false);
                  setActiveIndex(null);
                }}
                className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 ${
                  selected
                    ? "border-lantern-400 text-snow"
                    : "border-transparent text-silver hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 columns-1 gap-7 space-y-8 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((src, index) => {
            const meta = getGalleryPhotoMeta(src, index);
            return (
              <figure key={src} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Открыть фотографию: ${meta.alt}`}
                  style={{ aspectRatio: `${meta.width} / ${meta.height}` }}
                  className="frost-frame group relative block w-full overflow-hidden rounded-sm border border-line bg-night-800 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300"
                >
                  <img
                    src={src}
                    alt={meta.alt}
                    width={meta.width}
                    height={meta.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-lantern-300/0 transition-colors duration-200 group-hover:bg-lantern-300/10" />
                </button>
                <figcaption className="mt-2.5 text-xs leading-relaxed text-silver">
                  {meta.alt}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded) {
                  setExpanded(false);
                  document
                    .getElementById("gallery")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                  setExpanded(true);
                }
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-lantern-300/60 bg-transparent px-7 py-2.5 text-sm font-medium text-lantern-200 transition-colors duration-150 hover:bg-lantern-300 hover:text-night-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-outline-glow"
            >
              {expanded ? "Свернуть галерею" : `Показать все ${filteredPhotos.length} фото`}
            </button>
          </div>
        )}
      </div>

      {activeIndex !== null && activePhotoUrl && activeMeta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-night-950/96 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] max-w-5xl flex-col items-center"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-4 text-sm text-snow">
              <span className="tabular-nums text-lantern-300">
                {activeIndex + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Закрыть просмотр"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-white/10 text-snow transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : getPrevGalleryIndex(prev, filteredPhotos.length),
                  )
                }
                aria-label="Предыдущее фото"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-night-950/85 text-snow transition-colors hover:bg-lantern-300 md:-left-14 btn-outline-glow"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activePhotoUrl}
                alt={activeMeta.alt}
                width={activeMeta.width}
                height={activeMeta.height}
                decoding="async"
                className="max-h-[78vh] max-w-[90vw] rounded-sm object-contain md:max-w-4xl"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : getNextGalleryIndex(prev, filteredPhotos.length),
                  )
                }
                aria-label="Следующее фото"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-night-950/85 text-snow transition-colors hover:bg-lantern-300 md:-right-14 btn-outline-glow"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-frost-100 md:text-sm">{activeMeta.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
