import { useEffect, useState } from "react";
import { ArrowUpRight, Image as ImageIcon, X } from "lucide-react";
import { CLIENT_REVIEWS, type ClientReview } from "@/lib/events-content";
import { VK_REVIEWS_URL } from "@/lib/seo";

export function ReviewsSection() {
  const [selected, setSelected] = useState<ClientReview | null>(null);
  const featured = CLIENT_REVIEWS[1] ?? CLIENT_REVIEWS[0];
  const secondary = CLIENT_REVIEWS.filter((item) => item.id !== featured.id);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="reviews"
      className="border-t border-line bg-night-950/55 py-20 text-snow lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Доверие клиентов</p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold leading-[1.08] text-snow md:text-5xl">
              Отзывы{" "}
              <span className="italic font-medium text-lantern-300">о проведённых вечерах</span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-silver">
              Подлинные слова молодожёнов и заказчиков без редактуры. К каждому отзыву можно открыть
              оригинальный скриншот из обсуждения ВКонтакте.
            </p>
          </div>

          <a
            href={VK_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-snow underline decoration-lantern-300/45 underline-offset-4 transition-colors hover:text-lantern-200 hover:decoration-lantern-300 whitespace-nowrap shrink-0"
          >
            Все отзывы ВКонтакте
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Editorial Featured Review */}
        <article className="border-b border-line py-10 md:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-lantern-300">{featured.context}</p>
              <blockquote className="font-display mt-4 text-2xl font-medium leading-[1.28] text-snow md:text-[34px]">
                «{featured.quote}»
              </blockquote>
            </div>
            <div className="flex flex-col justify-between pt-4 lg:col-span-4 lg:border-l lg:border-line lg:pt-0 lg:pl-8">
              <div>
                <div className="text-base font-semibold text-snow">{featured.author}</div>
                <div className="mt-1 text-xs text-silver">Подтверждено скриншотом ВКонтакте</div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 rounded-sm border border-lantern-300/60 px-4 py-2 text-xs font-semibold text-lantern-200 transition-colors hover:bg-lantern-300 hover:text-night-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-outline-glow"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Открыть скриншот отзыва
              </button>
            </div>
          </div>
        </article>

        {/* Secondary Verbatim Reviews (Open Hairline Press Grid) */}
        <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
          {secondary.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border-b border-line py-8"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-base font-semibold text-snow">{review.author}</div>
                  <div className="text-xs text-silver">{review.context}</div>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-silver md:text-base">
                  «{review.quote}»
                </blockquote>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setSelected(review)}
                  className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-lantern-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Открыть скриншот отзыва
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Скриншот отзыва: ${selected.author}`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-night-950/94 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-sm border border-line bg-night-800 p-4 md:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-3">
              <div>
                <div className="text-sm font-semibold text-snow">{selected.author}</div>
                <div className="text-xs text-silver">{selected.context}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Закрыть скриншот отзыва"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-snow transition-colors hover:bg-night-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={selected.screenshot}
              alt={`Оригинал отзыва ВКонтакте от клиента ${selected.author}`}
              width={selected.screenshotWidth}
              height={selected.screenshotHeight}
              loading="lazy"
              decoding="async"
              className="max-h-[75vh] w-full rounded-sm border border-line bg-night-900/60 object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
