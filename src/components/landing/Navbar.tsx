import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "О ведущей", hash: "about" },
  { label: "Форматы", hash: "events" },
  { label: "Портфолио", hash: "gallery" },
  { label: "Отзывы", hash: "reviews" },
  { label: "Стоимость", hash: "price" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`winter-header fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "border-b border-line bg-night-900/96 backdrop-blur-md"
          : "border-b border-transparent bg-night-900/82 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 lg:h-[72px]">
        <Link
          to="/"
          className="winter-brand font-display text-2xl font-semibold tracking-[-0.01em] text-snow whitespace-nowrap shrink-0 transition-colors hover:text-lantern-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lantern-300"
        >
          Ксения Архарова
        </Link>

        <nav aria-label="Основная навигация" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="glow-link text-sm font-medium text-silver underline-offset-[6px] transition-colors duration-150 hover:text-lantern-200 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lantern-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden rounded-sm px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 lg:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-300 btn-gold"
          >
            Обсудить дату
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line bg-night-800/55 text-snow transition-colors hover:bg-night-700 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-night-900/60 px-6 py-6 lg:hidden">
          <nav aria-label="Мобильная навигация" className="flex flex-col divide-y divide-line">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-snow transition-colors hover:text-lantern-200"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-5">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-sm px-5 py-3 text-sm font-medium btn-gold"
              >
                Обсудить дату
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
