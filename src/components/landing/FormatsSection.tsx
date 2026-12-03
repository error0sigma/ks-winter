import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import type { EventFormatId } from "@/lib/booking";
import type { PublicRoutePath } from "@/lib/seo";
import weddingPhoto from "@/content/gallery/q21.webp";
import anniversaryPhoto from "@/content/gallery/08.webp";
import corpPhoto from "@/content/gallery/q23.webp";
import privatePhoto from "@/content/gallery/q22.webp";

interface FormatEntry {
  id: EventFormatId;
  num: string;
  path: Exclude<PublicRoutePath, "/">;
  title: string;
  subtitle: string;
  meta: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

const FEATURED_WEDDING: FormatEntry = {
  id: "wedding",
  num: "01",
  path: "/svadby",
  title: "Свадьбы и выездные церемонии",
  subtitle:
    "Трогательная регистрация, мягкая встреча гостей и свадебный банкет по сценарию о вашей паре — с интеллигентным юмором и вниманием к старшему поколению.",
  meta: "Камерно от 12 человек или масштабный банкет",
  image: weddingPhoto,
  alt: "Ксения Архарова с микрофоном и гостями свадьбы на открытой площадке",
  width: 1920,
  height: 1280,
};

const SECONDARY_PAIR: FormatEntry[] = [
  {
    id: "anniversary",
    num: "02",
    path: "/yubilei",
    title: "Семейные юбилеи",
    subtitle:
      "Тёплый вечер с персональными интерактивами о герое праздника, где поколения разных возрастов чувствуют себя комфортно за одним столом.",
    meta: "Персональная история юбиляра",
    image: anniversaryPhoto,
    alt: "Радостные эмоции гостей на семейном юбилее в ресторане Москвы",
    width: 1280,
    height: 853,
  },
  {
    id: "corporate",
    num: "03",
    path: "/korporativy",
    title: "Корпоративы и деловые вечера",
    subtitle:
      "Точный баланс официальной части, награждений и живого командного отдыха: новогодние вечера, юбилеи компаний и партнёрские ужины.",
    meta: "От 20 до 250+ сотрудников, договор",
    image: corpPhoto,
    alt: "Дружный тост и командная атмосфера на банкете",
    width: 1920,
    height: 1282,
  },
];

const PRIVATE_FORMAT: FormatEntry = {
  id: "private",
  num: "04",
  path: "/chastnye-sobytiya",
  title: "Частные события и выпускные",
  subtitle:
    "Дни рождения, выпускные вечера, семейные ужины и загородные уикенды — легко подстраиваю программу под характер вашей компании и любую площадку.",
  meta: "Москва, Подмосковье и выезд в регионы",
  image: privatePhoto,
  alt: "Праздничный финал частного торжества с бенгальскими огнями",
  width: 1920,
  height: 1280,
};

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Созвон или встреча",
    detail: "Обсуждаем дату, площадку, состав гостей и ваши пожелания к настроению вечера.",
  },
  {
    num: "02",
    title: "Концепция и договор",
    detail: "Фиксируем стоимость, дату и формат работы официально без скрытых доплат.",
  },
  {
    num: "03",
    title: "Сценарий и плейлист",
    detail: "Согласовываем тайминг, музыкальные предпочтения и детали программы.",
  },
  {
    num: "04",
    title: "Проведение праздника",
    detail: "Приезжаем заранее, настраиваем звук и держим темп от встречи гостей до финала.",
  },
];

const DELIVERABLES = [
  "Работа ведущей на протяжении всего вечера",
  "Профессиональный DJ Валерий и комплект звука",
  "Индивидуальный сценарий и детальный тайминг",
  "Консультации и помощь на этапе подготовки",
  "Современные интерактивы без неловких конкурсов",
  "Координация тостов, кухни и артистов в зале",
];

interface FormatsSectionProps {
  onSelectFormat: (format: EventFormatId) => void;
}

export function FormatsSection({ onSelectFormat }: FormatsSectionProps) {
  const handleChoose = (formatId: EventFormatId) => {
    onSelectFormat(formatId);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderActions = (item: FormatEntry) => (
    <div className="mt-6 flex flex-wrap items-center gap-5">
      <button
        type="button"
        onClick={() => handleChoose(item.id)}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-sm px-5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-gold"
      >
        Выбрать и обсудить
        <ChevronRight className="h-4 w-4" />
      </button>
      <Link
        to={item.path}
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-snow underline decoration-lantern-300/45 underline-offset-4 transition-colors hover:text-lantern-200 hover:decoration-lantern-300"
      >
        Подробнее о формате
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );

  return (
    <section id="events" className="bg-night-900/60 py-20 text-snow lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-5 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Направления работы</p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold leading-[1.08] text-snow md:text-5xl">
              Форматы мероприятий
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver md:text-base">
            Каждый вечер строится с чистого листа: от камерных ужинов до больших банкетов. Выберите
            интересующее направление или перейдите к контактам.
          </p>
        </div>

        {/* 01: Featured Wedding Spread */}
        <article className="mt-12 grid items-center gap-8 border-b border-line pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="frost-frame overflow-hidden rounded-sm border border-line bg-night-800">
              <img
                src={FEATURED_WEDDING.image}
                alt={FEATURED_WEDDING.alt}
                width={FEATURED_WEDDING.width}
                height={FEATURED_WEDDING.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <span className="text-xs font-medium text-lantern-300">{FEATURED_WEDDING.meta}</span>
              <span className="font-display text-xl text-mist tabular-nums">
                {FEATURED_WEDDING.num}
              </span>
            </div>
            <h3 className="font-display mt-5 text-3xl font-semibold leading-tight text-snow md:text-4xl">
              {FEATURED_WEDDING.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-silver md:text-base">
              {FEATURED_WEDDING.subtitle}
            </p>
            {renderActions(FEATURED_WEDDING)}
          </div>
        </article>

        {/* 02 & 03: Asymmetric Staggered Pair */}
        <div className="mt-14 grid items-start gap-12 border-b border-line pb-14 md:grid-cols-12">
          {SECONDARY_PAIR.map((item, idx) => (
            <article
              key={item.id}
              className={idx === 0 ? "md:col-span-6" : "md:col-span-6 md:pt-12"}
            >
              <div className="frost-frame overflow-hidden rounded-sm border border-line bg-night-800">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="eager"
                  decoding="async"
                  className={`w-full object-cover object-top ${
                    idx === 0 ? "aspect-[16/10]" : "aspect-[5/4]"
                  }`}
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium text-lantern-300">{item.meta}</span>
                <span className="font-display text-lg text-mist tabular-nums">{item.num}</span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-snow md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-silver md:text-base">
                {item.subtitle}
              </p>
              {renderActions(item)}
            </article>
          ))}
        </div>

        {/* 04: Reversed Horizontal Editorial Feature */}
        <article className="mt-14 grid items-center gap-8 border-b border-line pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <span className="text-xs font-medium text-lantern-300">{PRIVATE_FORMAT.meta}</span>
              <span className="font-display text-xl text-mist tabular-nums">
                {PRIVATE_FORMAT.num}
              </span>
            </div>
            <h3 className="font-display mt-5 text-3xl font-semibold leading-tight text-snow md:text-4xl">
              {PRIVATE_FORMAT.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-silver md:text-base">
              {PRIVATE_FORMAT.subtitle}
            </p>
            {renderActions(PRIVATE_FORMAT)}
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="frost-frame overflow-hidden rounded-sm border border-line bg-night-800">
              <img
                src={PRIVATE_FORMAT.image}
                alt={PRIVATE_FORMAT.alt}
                width={PRIVATE_FORMAT.width}
                height={PRIVATE_FORMAT.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>
        </article>

        {/* Open Architectural Preparation & Deliverables Ledger */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Порядок работы</p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-snow md:text-3xl">
              Как проходит подготовка
            </h3>
            <ol className="mt-6 divide-y divide-line border-t border-b border-line">
              {WORKFLOW_STEPS.map((step) => (
                <li key={step.num} className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                  <span className="font-display text-xl font-medium text-lantern-300 tabular-nums sm:col-span-1">
                    {step.num}
                  </span>
                  <span className="text-sm font-semibold text-snow sm:col-span-4 md:text-base">
                    {step.title}
                  </span>
                  <span className="text-sm leading-relaxed text-silver sm:col-span-7">
                    {step.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Команда и сервис</p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-snow md:text-3xl">
              Что входит в работу
            </h3>
            <ul className="mt-6 space-y-3.5 border-t border-line pt-5">
              {DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-snow md:text-base"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lantern-300" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
