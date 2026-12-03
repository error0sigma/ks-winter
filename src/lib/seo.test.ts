import test from "node:test";
import assert from "node:assert/strict";
import {
  FALLBACK_SITE_ORIGIN,
  PUBLIC_PAGES,
  buildCanonicalUrl,
  buildJsonLdGraph,
  buildRobotsTxt,
  buildSitemapXml,
  getCanonicalRedirect,
  normalizePathname,
  resolveSiteOrigin,
} from "./seo";

test("resolveSiteOrigin dynamically picks active deployment host (custom domain, AI Studio preview, or fallback)", () => {
  assert.equal(
    resolveSiteOrigin({
      forwardedHost: "www.ksenia-arkharova.ru",
      envSiteUrl: "https://other.ru",
      envAppUrl: "https://ais-dev-example.run.app",
    }),
    "https://ksenia-arkharova.ru",
  );

  assert.equal(
    resolveSiteOrigin({
      forwardedHost: "ais-pre-gmcmg43tcxya4dmrzkmdd6-30596031921.europe-west1.run.app",
      envSiteUrl: "https://ksenia-arkharova.ru",
      envAppUrl: "https://ais-dev-example.run.app",
    }),
    "https://ais-pre-gmcmg43tcxya4dmrzkmdd6-30596031921.europe-west1.run.app",
  );

  assert.equal(
    resolveSiteOrigin({
      originalHost: "ksenia-arkharova.ru",
      hostHeader: "localhost:3000",
    }),
    "https://ksenia-arkharova.ru",
  );

  assert.equal(
    resolveSiteOrigin({
      hostHeader: "localhost:3000",
      requestUrl: "https://ksenia-arkharova.ru/svadby",
    }),
    "https://ksenia-arkharova.ru",
  );

  assert.equal(
    resolveSiteOrigin({
      forwardedHost: "127.0.0.1:3000",
      hostHeader: "localhost:3000",
      envAppUrl: "https://ais-dev-example.run.app",
    }),
    "https://ais-dev-example.run.app",
  );

  assert.equal(
    resolveSiteOrigin({
      hostHeader: "localhost:3000",
      clientOrigin: "http://localhost:3000",
    }),
    FALLBACK_SITE_ORIGIN,
  );
});

test("buildCanonicalUrl strips query params, hashes, and trailing slashes cleanly", () => {
  assert.equal(
    buildCanonicalUrl("https://ksenia-arkharova.ru", "/?utm_source=yandex"),
    "https://ksenia-arkharova.ru/",
  );
  assert.equal(
    buildCanonicalUrl("https://ksenia-arkharova.ru", "/svadby/?yclid=123#faq"),
    "https://ksenia-arkharova.ru/svadby",
  );
  assert.equal(normalizePathname("/yubilei///"), "/yubilei");
});

test("PUBLIC_PAGES have unique titles, descriptions, H1s, and healthy snippet lengths", () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const h1s = new Set<string>();

  for (const page of PUBLIC_PAGES) {
    assert.ok(!titles.has(page.title), `Duplicate title: ${page.title}`);
    assert.ok(!descriptions.has(page.description), `Duplicate description: ${page.description}`);
    assert.ok(!h1s.has(page.h1), `Duplicate H1: ${page.h1}`);

    titles.add(page.title);
    descriptions.add(page.description);
    h1s.add(page.h1);

    assert.ok(
      page.title.length >= 30 && page.title.length <= 65,
      `Title length out of range (${page.title.length}): ${page.title}`,
    );
    assert.ok(
      page.description.length >= 120 && page.description.length <= 165,
      `Description length out of range (${page.description.length}): ${page.description}`,
    );
  }
});

test("buildRobotsTxt allows crawling assets and links to HTTPS sitemap", () => {
  const txt = buildRobotsTxt("https://ksenia-arkharova.ru");
  assert.match(txt, /^User-agent: \*/m);
  assert.match(txt, /^Allow: \//m);
  assert.match(txt, /Sitemap: https:\/\/ksenia-arkharova\.ru\/sitemap\.xml/);
  assert.match(txt, /Clean-param: utm_source/);
  assert.doesNotMatch(txt, /Disallow: \/\s*$/m);
});

test("buildSitemapXml emits valid HTTPS URLs for all PUBLIC_PAGES without duplicates", () => {
  const xml = buildSitemapXml("https://ksenia-arkharova.ru");
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  for (const page of PUBLIC_PAGES) {
    const expected = buildCanonicalUrl("https://ksenia-arkharova.ru", page.path);
    assert.ok(xml.includes(`<loc>${expected}</loc>`), `Missing loc for ${expected}`);
  }
  const locCount = (xml.match(/<loc>/g) ?? []).length;
  assert.equal(locCount, PUBLIC_PAGES.length);
});

test("buildJsonLdGraph produces valid WebSite, WebPage, Person, Service, BreadcrumbList, FAQPage", () => {
  const graph = buildJsonLdGraph({
    origin: "https://ksenia-arkharova.ru",
    path: "/svadby",
    title: "Ведущая на свадьбу",
    description: "Описание",
    serviceName: "Ведущая на свадьбу в Москве",
    breadcrumbs: [
      { name: "Главная", path: "/" },
      { name: "Свадьбы", path: "/svadby" },
    ],
    faqs: [{ question: "Заключаете ли вы договор?", answer: "Да, официально по договору." }],
  });

  const types = graph["@graph"].map((node) => node["@type"]);
  assert.ok(types.includes("WebSite"));
  assert.ok(types.includes("WebPage"));
  assert.ok(types.includes("Person"));
  assert.ok(types.includes("Service"));
  assert.ok(types.includes("BreadcrumbList"));
  assert.ok(types.includes("FAQPage"));
});

test("getCanonicalRedirect normalizes www, trailing slashes, and never loops behind TLS-terminating proxies", () => {
  const trailing = getCanonicalRedirect({
    requestUrl: "http://localhost:3000/svadby/?utm_source=vk",
    hostHeader: "localhost:3000",
  });
  assert.deepEqual(trailing, {
    status: 301,
    targetUrl: "/svadby?utm_source=vk",
  });

  const indexHtml = getCanonicalRedirect({
    requestUrl: "https://ksenia-arkharova.ru/index.html",
    hostHeader: "ksenia-arkharova.ru",
  });
  assert.deepEqual(indexHtml, {
    status: 301,
    targetUrl: "/",
  });

  const wwwToApex = getCanonicalRedirect({
    requestUrl: "http://localhost:3000/yubilei/",
    forwardedHost: "www.ksenia-arkharova.ru",
    hostHeader: "localhost:3000",
  });
  assert.deepEqual(wwwToApex, {
    status: 301,
    targetUrl: "https://ksenia-arkharova.ru/yubilei",
  });

  // Behind Google AI Studio / Cloud Run nginx, Host is localhost:3000 and X-Forwarded-Host is *.run.app
  assert.equal(
    getCanonicalRedirect({
      requestUrl: "http://localhost:3000/",
      forwardedHost: "ais-dev-gmcmg43tcxya4dmrzkmdd6-30596031921.europe-west1.run.app",
      hostHeader: "localhost:3000",
    }),
    null,
  );
});
