import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/landing/Navbar";
import { ContactSection } from "@/components/landing/ContactSection";
import { Footer } from "@/components/landing/Footer";
import type { EventFormatId } from "@/lib/booking";
import { CLIENT_REVIEWS, FORMAT_PAGE_LIST, type FormatDetailPageData } from "@/lib/events-content";
import { PAGE_METADATA_BY_PATH, VK_REVIEWS_URL, buildJsonLdGraph } from "@/lib/seo";

interface FormatPageViewProps {
  data: FormatDetailPageData;
  siteOrigin: string;
}

export function FormatPageView({ data, siteOrigin }: FormatPageViewProps) {
  const [selectedFormat, setSelectedFormat] = useState<EventFormatId>(data.formatId);
  const pageSeo = PAGE_METADATA_BY_PATH[data.path];
  const siblingFormats = FORMAT_PAGE_LIST.filter((item) => item.path !== data.path);

  const schemaGraph = buildJsonLdGraph({
    origin: siteOrigin,
    path: data.path,
    title: pageSeo.title,
    description: pageSeo.description,
    serviceName: data.serviceName,
    serviceDescription: data.serviceDescription,
    breadcrumbs: [
      { name: "Главная", path: "/" },
      { name: data.shortLabel, path: data.path },
    ],
    faqs: data.faqs,
  });

  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-line bg-night-900/60 pt-24 pb-16 text-snow lg:pt-32 lg:pb-24">
          <div className="mx-auto max-w-6xl px-6">
            <nav
              aria-label="Хлебные крошки"
              className="mb-8 flex items-center gap-2 text-xs text-silver"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Главная
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
              <Link to="/" hash="events" className="transition-colors hover:text-white">
                Форматы
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-lantern-300">
                {data.shortLabel}
              </span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">{data.eyebrow}</p>
                <h1 className="font-display text-balance mt-3 text-[clamp(2.25rem,4.5vw,3.9rem)] font-semibold leading-[1.05] text-snow">
                  {data.h1}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
                  {data.lead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm px-6 py-3 text-sm font-medium whitespace-nowrap shrink-0 btn-gold"
                  >
                    Обсудить дату
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/"
                    hash="gallery"
                    className="inline-flex min-h-11 items-center rounded-sm border border-snow/25 bg-night-800/55 px-5 py-3 text-sm font-medium text-snow transition-colors hover:border-lantern-400 hover:text-lantern-200 whitespace-nowrap shrink-0"
                  >
                    Смотреть портфолио
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="frost-frame overflow-hidden rounded-sm border border-line bg-night-800">
                  <img
                    src={data.heroImage.src}
                    alt={data.heroImage.alt}
                    width={data.heroImage.width}
                    height={data.heroImage.height}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-night-800/55 py-16 text-snow lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-balance text-3xl font-semibold leading-[1.1] text-snow md:text-4xl">
                {data.highlightsHeading}
              </h2>
              <div className="mt-8 divide-y divide-line border-t border-b border-line">
                {data.highlights.map((item, idx) => (
                  <div key={item.title} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
                    <span className="font-display text-lg font-medium text-lantern-300 tabular-nums sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-lg font-semibold text-snow">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-silver md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lantern-panel snow-cap rounded-sm p-8 text-snow">
                <h2 className="font-display text-2xl font-semibold text-snow md:text-3xl">
                  {data.includedHeading}
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {data.includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-frost-100"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-lantern-300" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <div className="text-xs font-medium text-silver">Стоимость программы</div>
                  <div className="font-display mt-1 text-3xl font-semibold text-snow tabular-nums">
                    от 50 000 ₽
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-night-950/55 py-16 text-snow lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-balance text-3xl font-semibold text-snow md:text-4xl">
              {data.galleryHeading}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.galleryPhotos.map((photo) => (
                <figure key={photo.src} className="space-y-2">
                  <div
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                    className="frost-frame overflow-hidden rounded-sm border border-line bg-night-800"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="text-xs leading-relaxed text-silver">
                    {photo.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-night-900/60 py-16 text-snow lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold text-snow md:text-4xl">
                Частые вопросы
              </h2>
              <Accordion
                type="single"
                collapsible
                className="mt-6 divide-y divide-line border-t border-b border-line"
              >
                {data.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={faq.question}
                    value={`format-faq-${idx}`}
                    className="border-b-0"
                  >
                    <AccordionTrigger className="py-4 text-left text-base font-medium text-snow hover:text-lantern-200 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-silver">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-3xl font-semibold text-snow md:text-4xl">
                  Отзывы клиентов
                </h2>
                <a
                  href={VK_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-lantern-300 underline underline-offset-4 hover:text-white"
                >
                  Все отзывы ВК
                </a>
              </div>
              <div className="mt-6 divide-y divide-line border-t border-b border-line">
                {CLIENT_REVIEWS.slice(0, 3).map((review) => (
                  <article key={review.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-sm font-semibold text-snow">{review.author}</div>
                      <div className="text-xs text-silver">{review.context}</div>
                    </div>
                    <blockquote className="mt-2.5 text-sm leading-relaxed text-silver">
                      «{review.quote}»
                    </blockquote>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-night-800/55 py-14 text-snow">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl font-semibold text-snow md:text-3xl">
              Другие форматы мероприятий
            </h2>
            <div className="mt-6 grid gap-8 border-t border-line pt-6 md:grid-cols-3">
              {siblingFormats.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex flex-col justify-between border-b border-line pb-6 transition-colors hover:border-lantern-400 md:border-b-0 md:pb-0"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-snow transition-colors group-hover:text-lantern-200">
                      {item.shortLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver">
                      {item.serviceDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-lantern-300 group-hover:text-white">
                    Подробнее
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactSection selectedFormat={selectedFormat} onFormatChange={setSelectedFormat} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
    </>
  );
}
