import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { type ReactNode } from "react";
import {
  BRAND_NAME,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  PAGE_METADATA_BY_PATH,
  SITE_NAME,
  buildCanonicalUrl,
  getPublicPageSeo,
  resolveSiteOrigin,
} from "@/lib/seo";

import { WinterEffects } from "@/components/winter/WinterEffects";

import appCss from "../styles.css?url";

const getResolvedOrigin = createIsomorphicFn()
  .server(() => {
    const req = getRequest();
    const serverProcessEnv = typeof process !== "undefined" ? process.env : undefined;
    return resolveSiteOrigin({
      forwardedHost: req.headers.get("x-forwarded-host"),
      originalHost: req.headers.get("x-original-host"),
      hostHeader: req.headers.get("host"),
      requestUrl: req.url,
      envSiteUrl:
        serverProcessEnv?.SITE_URL ??
        serverProcessEnv?.VITE_SITE_URL ??
        import.meta.env.VITE_SITE_URL,
      envAppUrl: serverProcessEnv?.APP_URL,
    });
  })
  .client(() =>
    resolveSiteOrigin({
      clientOrigin: window.location.origin,
      envSiteUrl: import.meta.env.VITE_SITE_URL,
    }),
  );

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-night-900/60 px-6 py-20 text-snow">
      <div className="max-w-lg border-t border-b border-line py-12 text-center">
        <p className="font-display text-lg italic text-lantern-300 winter-eyebrow">Ошибка 404</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-snow md:text-5xl">
          Страница не найдена
        </h1>
        <p className="mt-4 text-base leading-relaxed text-silver">
          Возможно, ссылка устарела или адрес набран с опечаткой. Перейдите на главную страницу или
          выберите интересующий формат мероприятия.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium transition-colors btn-gold"
          >
            На главную
          </Link>
          <Link
            to="/svadby"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-night-800/70 px-5 py-2.5 text-sm font-medium text-snow transition-colors hover:border-lantern-400"
          >
            Свадьбы
          </Link>
          <Link
            to="/yubilei"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-night-800/70 px-5 py-2.5 text-sm font-medium text-snow transition-colors hover:border-lantern-400"
          >
            Юбилеи
          </Link>
          <Link
            to="/korporativy"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-night-800/70 px-5 py-2.5 text-sm font-medium text-snow transition-colors hover:border-lantern-400"
          >
            Корпоративы
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-night-900/60 px-6 py-20 text-snow">
      <div className="max-w-md border-t border-b border-line py-10 text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-snow">
          Страница временно недоступна
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-silver">
          Произошла ошибка при загрузке. Попробуйте обновить страницу или вернуться на главную.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors btn-gold"
          >
            Попробовать снова
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-night-800/70 px-5 py-2.5 text-sm font-medium text-snow transition-colors hover:border-lantern-400"
          >
            На главную
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => {
    const siteOrigin = getResolvedOrigin();
    const pageSeo = getPublicPageSeo(location.pathname);
    return { siteOrigin, pageSeo };
  },
  head: ({ match }) => {
    const siteOrigin = match.context.siteOrigin;
    const pageSeo = match.context.pageSeo;
    const isNotFound = !pageSeo;
    const activeSeo = pageSeo ?? PAGE_METADATA_BY_PATH["/"];
    const ogImageUrl = `${siteOrigin}${OG_IMAGE_PATH}`;

    const baseLinks = [
      { rel: "stylesheet" as const, href: appCss },
      { rel: "icon" as const, href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon" as const, href: "/favicon.png" },
      { rel: "preconnect" as const, href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect" as const,
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous" as const,
      },
      {
        rel: "stylesheet" as const,
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap",
      },
    ];

    if (isNotFound) {
      return {
        meta: [
          { charSet: "utf-8" },
          { name: "viewport", content: "width=device-width, initial-scale=1" },
          { title: "Страница не найдена (404) — Ксения Архарова" },
          {
            name: "description",
            content: "Запрошенная страница не найдена. Перейдите на главную страницу сайта.",
          },
          { name: "robots", content: "noindex, nofollow" },
        ],
        links: baseLinks,
      };
    }

    const canonicalUrl = buildCanonicalUrl(siteOrigin, activeSeo.path);

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: activeSeo.title },
        { name: "description", content: activeSeo.description },
        {
          name: "robots",
          content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { name: "author", content: BRAND_NAME },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "ru_RU" },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: activeSeo.ogTitle },
        { property: "og:description", content: activeSeo.description },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
        { property: "og:image:width", content: "1920" },
        { property: "og:image:height", content: "1280" },
        { property: "og:image:alt", content: OG_IMAGE_ALT },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: activeSeo.ogTitle },
        { name: "twitter:description", content: activeSeo.description },
        { name: "twitter:image", content: ogImageUrl },
        { name: "twitter:image:alt", content: OG_IMAGE_ALT },
      ],
      links: [
        baseLinks[0],
        { rel: "canonical" as const, href: canonicalUrl },
        ...baseLinks.slice(1),
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

export function useSiteOrigin(): string {
  return Route.useRouteContext().siteOrigin;
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <WinterEffects />
    </QueryClientProvider>
  );
}
