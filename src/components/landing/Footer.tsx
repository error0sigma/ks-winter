import { Link } from "@tanstack/react-router";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164, VK_REVIEWS_URL } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="winter-footer border-t border-white/10 pt-14 text-frost-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link
            to="/"
            className="font-display text-2xl font-semibold text-snow transition-colors hover:text-lantern-200"
          >
            Ксения Архарова
          </Link>
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-silver">
            Профессиональная ведущая свадеб, юбилеев, корпоративов и частных событий в Москве,
            Подмосковье и с выездом в другие города. Работа в паре с DJ Валерием по договору.
          </p>
        </div>

        <nav aria-label="Форматы мероприятий" className="md:col-span-3">
          <div className="font-display text-base italic text-lantern-300">Форматы</div>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li>
              <Link to="/svadby" className="transition-colors hover:text-lantern-200">
                Свадьбы
              </Link>
            </li>
            <li>
              <Link to="/yubilei" className="transition-colors hover:text-lantern-200">
                Юбилеи
              </Link>
            </li>
            <li>
              <Link to="/korporativy" className="transition-colors hover:text-lantern-200">
                Корпоративы
              </Link>
            </li>
            <li>
              <Link to="/chastnye-sobytiya" className="transition-colors hover:text-lantern-200">
                Частные события
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Разделы сайта" className="md:col-span-2">
          <div className="font-display text-base italic text-lantern-300">Разделы</div>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li>
              <Link to="/" hash="about" className="transition-colors hover:text-lantern-200">
                О ведущей
              </Link>
            </li>
            <li>
              <Link to="/" hash="gallery" className="transition-colors hover:text-lantern-200">
                Портфолио
              </Link>
            </li>
            <li>
              <Link to="/" hash="price" className="transition-colors hover:text-lantern-200">
                Стоимость
              </Link>
            </li>
            <li>
              <a
                href={VK_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-lantern-200"
              >
                Отзывы ВКонтакте
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3 md:text-right">
          <div className="font-display text-base italic text-lantern-300">Связаться</div>
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="mt-3 block text-sm font-semibold text-snow tabular-nums transition-colors hover:text-lantern-200"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          <p className="mt-1.5 text-xs whitespace-nowrap text-silver">
            Ежедневно 10:00–22:00 МСК
          </p>
          <p className="mt-3 text-xs text-mist">© {new Date().getFullYear()} · Москва и МО</p>
        </div>
      </div>
    </footer>
  );
}
