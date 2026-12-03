export const SITE_NAME = "Ксения Архарова — Ведущая мероприятий";
export const BRAND_NAME = "Ксения Архарова";
export const CONTACT_PHONE_DISPLAY = "+7 926 900 30-52";
export const CONTACT_PHONE_E164 = "+79269003052";
export const VK_REVIEWS_URL = "https://vk.ru/topic-76803642_30996636";
export const OG_IMAGE_PATH = "/og-image.jpg";
export const OG_IMAGE_ALT = "Ксения Архарова — профессиональная ведущая мероприятий в Москве и МО";
export const FALLBACK_SITE_ORIGIN =
  "https://ais-pre-gmcmg43tcxya4dmrzkmdd6-30596031921.europe-west1.run.app";

export type PublicRoutePath = "/" | "/svadby" | "/yubilei" | "/korporativy" | "/chastnye-sobytiya";

export interface PublicPageSeo {
  path: PublicRoutePath;
  title: string;
  ogTitle: string;
  description: string;
  h1: string;
  breadcrumbLabel: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  lastmod: string;
  imagePath: string;
  imageTitle: string;
}

export const PUBLIC_PAGES: PublicPageSeo[] = [
  {
    path: "/",
    title: "Ксения Архарова — ведущая мероприятий в Москве и МО",
    ogTitle: "Ксения Архарова — ведущая свадеб, юбилеев и корпоративов",
    description:
      "Профессиональная ведущая свадеб, юбилеев и корпоративов в Москве и Подмосковье. Опыт более 22 лет, 600+ событий, тандем с DJ, договор, от 50 000 ₽.",
    h1: "Ведущая мероприятий, которые вспоминают годами",
    breadcrumbLabel: "Главная",
    changefreq: "weekly",
    priority: "1.0",
    lastmod: "2026-11-30",
    imagePath: OG_IMAGE_PATH,
    imageTitle: "Ведущая мероприятий Ксения Архарова",
  },
  {
    path: "/svadby",
    title: "Ведущая на свадьбу в Москве и МО — Ксения Архарова",
    ogTitle: "Ведущая на свадьбу и выездную церемонию — Ксения Архарова",
    description:
      "Проведение свадеб и выездных церемоний в Москве и Подмосковье. Индивидуальный сценарий для вашей пары, тандем с DJ Валерием, договор, от 50 000 ₽.",
    h1: "Ведущая на свадьбу в Москве и Подмосковье",
    breadcrumbLabel: "Свадьбы",
    changefreq: "monthly",
    priority: "0.9",
    lastmod: "2026-11-30",
    imagePath: OG_IMAGE_PATH,
    imageTitle: "Проведение свадеб и выездных церемоний с Ксенией Архаровой",
  },
  {
    path: "/yubilei",
    title: "Ведущая на юбилей в Москве и области — Ксения Архарова",
    ogTitle: "Ведущая на семейный юбилей в Москве и МО — Ксения Архарова",
    description:
      "Тёплый семейный юбилей в Москве и МО с ведущей Ксенией Архаровой. Персональные интерактивы, внимание гостям разных поколений, DJ, от 50 000 ₽.",
    h1: "Ведущая на юбилей и семейный праздник в Москве",
    breadcrumbLabel: "Юбилеи",
    changefreq: "monthly",
    priority: "0.8",
    lastmod: "2026-11-30",
    imagePath: OG_IMAGE_PATH,
    imageTitle: "Проведение юбилеев и семейных торжеств с Ксенией Архаровой",
  },
  {
    path: "/korporativy",
    title: "Ведущая на корпоратив в Москве и МО — Ксения Архарова",
    ogTitle: "Ведущая на корпоративный вечер и деловое событие — Ксения Архарова",
    description:
      "Организация и ведение корпоративов, новогодних вечеров и юбилеев компаний в Москве. Баланс деловой части и отдыха, DJ и звук, договор, от 50 000 ₽.",
    h1: "Ведущая на корпоратив и деловое событие",
    breadcrumbLabel: "Корпоративы",
    changefreq: "monthly",
    priority: "0.8",
    lastmod: "2026-11-30",
    imagePath: OG_IMAGE_PATH,
    imageTitle: "Ведущая корпоративных мероприятий Ксения Архарова",
  },
  {
    path: "/chastnye-sobytiya",
    title: "Ведущая на день рождения и выпускной — Ксения Архарова",
    ogTitle: "Ведущая на частные праздники, дни рождения и выпускные — Ксения Архарова",
    description:
      "Проведение дней рождения, выпускных вечеров и семейных торжеств в Москве, МО и на выезде. Живая атмосфера, работа в паре с DJ, договор, от 50 000 ₽.",
    h1: "Ведущая на день рождения, выпускной и частный праздник",
    breadcrumbLabel: "Частные события",
    changefreq: "monthly",
    priority: "0.8",
    lastmod: "2026-11-30",
    imagePath: OG_IMAGE_PATH,
    imageTitle: "Частные праздники и дни рождения с ведущей Ксенией Архаровой",
  },
];

export const PAGE_METADATA_BY_PATH: Record<PublicRoutePath, PublicPageSeo> = Object.fromEntries(
  PUBLIC_PAGES.map((page) => [page.path, page]),
) as Record<PublicRoutePath, PublicPageSeo>;

export interface OriginResolutionInput {
  forwardedHost?: string | null;
  originalHost?: string | null;
  hostHeader?: string | null;
  requestUrl?: string | null;
  clientOrigin?: string | null;
  envSiteUrl?: string | null;
  envAppUrl?: string | null;
}

const LOCAL_HOST_PATTERNS = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]", "::1"];

export function isLocalHost(hostOrUrl: string): boolean {
  const value = hostOrUrl.trim().toLowerCase();
  if (!value) return true;
  const withoutProtocol = value.replace(/^https?:\/\//, "").split("/")[0] ?? "";
  const hostname = withoutProtocol.replace(/:\d+$/, "");
  return (
    LOCAL_HOST_PATTERNS.includes(hostname) ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  );
}

export function normalizeHttpsOrigin(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  try {
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withScheme);
    if (isLocalHost(url.host)) return null;
    const canonicalHost = url.host.replace(/^www\./i, "");
    return `https://${canonicalHost}`;
  } catch {
    return null;
  }
}

export function resolveSiteOrigin(input: OriginResolutionInput = {}): string {
  const firstForwardedHost = input.forwardedHost?.split(",")[0]?.trim();
  const fromForwardedHost = normalizeHttpsOrigin(firstForwardedHost);
  if (fromForwardedHost) return fromForwardedHost;

  const firstOriginalHost = input.originalHost?.split(",")[0]?.trim();
  const fromOriginalHost = normalizeHttpsOrigin(firstOriginalHost);
  if (fromOriginalHost) return fromOriginalHost;

  const fromHostHeader = normalizeHttpsOrigin(input.hostHeader);
  if (fromHostHeader) return fromHostHeader;

  const fromRequestUrl = normalizeHttpsOrigin(input.requestUrl);
  if (fromRequestUrl) return fromRequestUrl;

  const fromClientOrigin = normalizeHttpsOrigin(input.clientOrigin);
  if (fromClientOrigin) return fromClientOrigin;

  const fromSiteUrl = normalizeHttpsOrigin(input.envSiteUrl);
  if (fromSiteUrl) return fromSiteUrl;

  const fromAppUrl = normalizeHttpsOrigin(input.envAppUrl);
  if (fromAppUrl) return fromAppUrl;

  return FALLBACK_SITE_ORIGIN;
}

export function normalizePathname(pathname: string): string {
  const clean = (pathname.split("?")[0] ?? "/").split("#")[0] ?? "/";
  if (clean === "" || clean === "/") return "/";
  const collapsed = clean.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  return collapsed || "/";
}

export function buildCanonicalUrl(origin: string, pathname: string): string {
  const safeOrigin = normalizeHttpsOrigin(origin) ?? FALLBACK_SITE_ORIGIN;
  const cleanPath = normalizePathname(pathname);
  return cleanPath === "/" ? `${safeOrigin}/` : `${safeOrigin}${cleanPath}`;
}

export function getPublicPageSeo(pathname: string): PublicPageSeo | undefined {
  const normalized = normalizePathname(pathname) as PublicRoutePath;
  return PAGE_METADATA_BY_PATH[normalized];
}

export function buildRobotsTxt(origin: string): string {
  const safeOrigin = normalizeHttpsOrigin(origin) ?? FALLBACK_SITE_ORIGIN;
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Yandex",
    "Allow: /",
    "Disallow: /api/",
    "Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&fbclid&_openstat&from /",
    "",
    `Sitemap: ${safeOrigin}/sitemap.xml`,
    "",
  ].join("\n");
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(origin: string, pages: PublicPageSeo[] = PUBLIC_PAGES): string {
  const safeOrigin = normalizeHttpsOrigin(origin) ?? FALLBACK_SITE_ORIGIN;
  const seen = new Set<string>();
  const uniquePages = pages.filter((page) => {
    const clean = normalizePathname(page.path);
    if (seen.has(clean)) return false;
    seen.add(clean);
    return true;
  });

  const entries = uniquePages
    .map((page) => {
      const loc = buildCanonicalUrl(safeOrigin, page.path);
      const imgLoc = `${safeOrigin}${page.imagePath.startsWith("/") ? page.imagePath : `/${page.imagePath}`}`;
      return [
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(page.lastmod)}</lastmod>`,
        `    <changefreq>${page.changefreq}</changefreq>`,
        `    <priority>${page.priority}</priority>`,
        "    <image:image>",
        `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
        `      <image:title>${escapeXml(page.imageTitle)}</image:title>`,
        "    </image:image>",
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    entries,
    "</urlset>",
    "",
  ].join("\n");
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface PageSchemaOptions {
  origin: string;
  path: PublicRoutePath;
  title: string;
  description: string;
  faqs?: FaqSchemaItem[];
  breadcrumbs?: BreadcrumbSchemaItem[];
  serviceName?: string;
  serviceDescription?: string;
}

export function buildJsonLdGraph(options: PageSchemaOptions) {
  const safeOrigin = normalizeHttpsOrigin(options.origin) ?? FALLBACK_SITE_ORIGIN;
  const pageUrl = buildCanonicalUrl(safeOrigin, options.path);
  const personId = `${safeOrigin}/#person`;
  const websiteId = `${safeOrigin}/#website`;
  const imageUrl = `${safeOrigin}${OG_IMAGE_PATH}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${safeOrigin}/`,
      name: SITE_NAME,
      inLanguage: "ru-RU",
      publisher: { "@id": personId },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: options.title,
      description: options.description,
      inLanguage: "ru-RU",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl,
        width: 1920,
        height: 1280,
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: BRAND_NAME,
      jobTitle: "Ведущая мероприятий",
      url: `${safeOrigin}/`,
      image: imageUrl,
      telephone: CONTACT_PHONE_E164,
      description:
        "Профессиональная ведущая свадеб, юбилеев и корпоративных мероприятий в Москве и Подмосковье. Опыт более 22 лет, свыше 600 проведённых событий, работа в паре с диджеем по договору.",
      sameAs: [VK_REVIEWS_URL],
      knowsAbout: [
        "Проведение свадеб и выездных церемоний",
        "Проведение юбилеев и семейных праздников",
        "Ведение корпоративных мероприятий",
        "Частные торжества и выпускные вечера",
      ],
      workLocation: {
        "@type": "Place",
        name: "Москва и Московская область",
      },
    },
  ];

  if (options.path === "/") {
    graph.push({
      "@type": "Service",
      "@id": `${safeOrigin}/#service`,
      name: "Услуги ведущей мероприятий в Москве и МО",
      provider: { "@id": personId },
      areaServed: [
        { "@type": "City", name: "Москва" },
        { "@type": "AdministrativeArea", name: "Московская область" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Форматы мероприятий",
        itemListElement: [
          {
            "@type": "Offer",
            url: buildCanonicalUrl(safeOrigin, "/svadby"),
            itemOffered: { "@type": "Service", name: "Ведущая на свадьбу и выездную церемонию" },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 50000,
              priceCurrency: "RUB",
            },
          },
          {
            "@type": "Offer",
            url: buildCanonicalUrl(safeOrigin, "/yubilei"),
            itemOffered: { "@type": "Service", name: "Ведущая на юбилей и семейный праздник" },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 50000,
              priceCurrency: "RUB",
            },
          },
          {
            "@type": "Offer",
            url: buildCanonicalUrl(safeOrigin, "/korporativy"),
            itemOffered: { "@type": "Service", name: "Ведущая на корпоратив" },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 50000,
              priceCurrency: "RUB",
            },
          },
          {
            "@type": "Offer",
            url: buildCanonicalUrl(safeOrigin, "/chastnye-sobytiya"),
            itemOffered: {
              "@type": "Service",
              name: "Ведущая на день рождения, выпускной и частное событие",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 50000,
              priceCurrency: "RUB",
            },
          },
        ],
      },
    });
  } else if (options.serviceName) {
    graph.push({
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: options.serviceName,
      description: options.serviceDescription ?? options.description,
      provider: { "@id": personId },
      url: pageUrl,
      areaServed: [
        { "@type": "City", name: "Москва" },
        { "@type": "AdministrativeArea", name: "Московская область" },
      ],
      offers: {
        "@type": "Offer",
        url: pageUrl,
        priceCurrency: "RUB",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 50000,
          priceCurrency: "RUB",
        },
      },
    });
  }

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: options.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: buildCanonicalUrl(safeOrigin, crumb.path),
      })),
    });
  }

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: options.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export interface RedirectDecision {
  targetUrl: string;
  status: 301;
}

const KNOWN_LOWERCASE_ROUTES = new Set<string>([
  "/svadby",
  "/yubilei",
  "/korporativy",
  "/chastnye-sobytiya",
]);

export function getCanonicalRedirect(input: {
  requestUrl: string;
  forwardedHost?: string | null;
  originalHost?: string | null;
  hostHeader?: string | null;
}): RedirectDecision | null {
  let url: URL;
  try {
    url = new URL(input.requestUrl);
  } catch {
    return null;
  }

  const pathname = url.pathname;
  // Never redirect internal Vite, build assets, API, or SEO endpoints
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/assets/") ||
    pathname.startsWith("/@") ||
    pathname.startsWith("/src/") ||
    pathname.startsWith("/node_modules/") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return null;
  }

  const rawHost =
    input.forwardedHost?.split(",")[0]?.trim() ||
    input.originalHost?.split(",")[0]?.trim() ||
    input.hostHeader?.trim() ||
    url.host;
  const isLocal = isLocalHost(rawHost);

  let targetOrigin: string | null = null;
  let needsRedirect = false;

  // 1. Canonicalize www.<domain> -> https://<domain> on non-local external hosts
  if (!isLocal) {
    const cleanHost = rawHost.replace(/^www\./i, "");
    if (cleanHost !== rawHost) {
      targetOrigin = `https://${cleanHost}`;
      needsRedirect = true;
    }
  }

  // 2. Index-document and trailing-slash / case normalization for HTML pages
  let targetPath = pathname;
  if (pathname === "/index.html" || pathname === "/index.htm" || pathname === "/index.php") {
    targetPath = "/";
    needsRedirect = true;
  } else if (pathname.length > 1 && pathname.endsWith("/") && !pathname.includes(".")) {
    targetPath = pathname.replace(/\/+$/, "") || "/";
    needsRedirect = true;
  }

  const lowerPath = targetPath.toLowerCase();
  if (targetPath !== lowerPath && KNOWN_LOWERCASE_ROUTES.has(lowerPath)) {
    targetPath = lowerPath;
    needsRedirect = true;
  }

  if (!needsRedirect) return null;

  return {
    status: 301,
    targetUrl: targetOrigin
      ? `${targetOrigin}${targetPath}${url.search}`
      : `${targetPath}${url.search}`,
  };
}
