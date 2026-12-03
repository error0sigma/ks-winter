import { ArrowRight } from "lucide-react";
import hostPortrait from "@/assets/host-portrait.jpg";

const KEY_FIGURES = [
  { value: "600+", label: "проведённых событий" },
  { value: "22 года", label: "опыта на сцене" },
  { value: "Ведущая + DJ", label: "единый тандем и звук" },
  { value: "По договору", label: "фиксированные условия" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="winter-hero border-b border-line bg-night-900/60 pt-24 pb-14 text-snow lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7 lg:pb-6">
            <p className="font-display text-lg italic text-lantern-300 md:text-xl winter-eyebrow">
              Ведущая мероприятий · Москва, Подмосковье и выезд
            </p>

            <h1 className="font-display text-balance mt-4 text-[clamp(2.45rem,4.5vw,4.15rem)] font-semibold leading-[1.03] tracking-[-0.015em] text-snow">
              Ведущая мероприятий, которые{" "}
              <span className="italic font-medium text-lantern-300">вспоминают годами</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.65] text-silver md:text-[18px]">
              Свадьбы, семейные юбилеи и корпоративные вечера с интеллигентным юмором, живой
              импровизацией и индивидуальным сценарием под вашу историю.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-sm px-7 py-3 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-gold"
              >
                Обсудить дату
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#gallery"
                className="inline-flex min-h-12 items-center rounded-sm border border-snow/25 bg-night-800/55 px-7 py-3 text-sm font-medium text-snow transition-colors duration-150 hover:border-lantern-400 hover:text-lantern-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300"
              >
                Смотреть портфолио
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md lg:max-w-none">
              <div className="frost-frame halo aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-sm border border-line bg-night-800">
                <img
                  src={hostPortrait}
                  alt="Ксения Архарова — профессиональная ведущая мероприятий в Москве и Московской области"
                  width={1278}
                  height={1920}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-line pt-3 text-xs text-silver">
                <span className="font-medium text-snow">Ксения Архарова</span>
                <span>В паре с DJ Валерием и звуком</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-9 lg:mt-20 lg:grid-cols-4">
          {KEY_FIGURES.map((item) => (
            <div
              key={item.label}
              className="border-l border-line pl-4 first:border-l-0 first:pl-0"
            >
              <dt className="font-display text-3xl font-semibold text-lantern-200 tabular-nums md:text-[34px]">
                {item.value}
              </dt>
              <dd className="mt-1.5 text-sm text-silver">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
