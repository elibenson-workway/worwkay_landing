/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Build-time prerender: renders the React app to static HTML for each language
 * so crawlers (and social scrapers that don't execute JS) receive real content.
 *
 *   dist/index.html      -> Spanish  (https://workwaytech.com/)
 *   dist/en/index.html   -> English  (https://workwaytech.com/en/)
 *   plus the legal pages (terms, privacy, refunds) in both languages, e.g.
 *   dist/terminos/index.html and dist/en/terms/index.html.
 *
 * Run after `vite build` (see the "build" script in package.json). The client
 * bundle hydrates this markup; language is derived from the URL path so the
 * initial client render matches the prerendered HTML.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToString } from "react-dom/server";
import App from "../src/App";
import { translations, type Language } from "../src/i18n";
import { legalDocs } from "../src/legal";
import { BUSINESS, PAGES, pathFor, type Page } from "../src/site";

const SITE = BUSINESS.site;
const OG_IMAGE = `${SITE}/logo.png`;

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(scriptDir, "../dist");

const pages = (["es", "en"] as Language[]).flatMap((lang) =>
  PAGES.map((page) => ({
    lang,
    page,
    outDir: path.join(distDir, pathFor(lang, page)),
    url: `${SITE}${pathFor(lang, page)}`,
  })),
);

function pageSeo(lang: Language, page: Page) {
  const seo = translations[lang].seo;
  if (page === "home") return seo;
  const doc = legalDocs[lang][page];
  return { ...seo, title: `${doc.title} — WorkwayTech`, description: doc.description };
}

function headTags(lang: Language, page: Page, url: string): string {
  const seo = pageSeo(lang, page);
  const altLocale = translations[lang === "es" ? "en" : "es"].seo.ogLocale;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "WorkwayTech",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url,
    description: seo.description,
    inLanguage: lang,
    offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
    publisher: {
      "@type": "Organization",
      name: "WorkwayTech",
      url: SITE,
      logo: OG_IMAGE,
      email: BUSINESS.email,
      telephone: BUSINESS.phoneE164,
      founder: { "@type": "Person", name: BUSINESS.operator },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tijuana",
        addressRegion: "Baja California",
        addressCountry: "MX",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: BUSINESS.email,
        telephone: BUSINESS.phoneE164,
        availableLanguage: ["es", "en"],
      },
    },
  });

  return [
    `<meta name="description" content="${seo.description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="WorkwayTech" />`,
    `<meta property="og:title" content="${seo.title}" />`,
    `<meta property="og:description" content="${seo.description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:alt" content="${seo.ogImageAlt}" />`,
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${altLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${seo.title}" />`,
    `<meta name="twitter:description" content="${seo.description}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="es" href="${SITE}${pathFor("es", page)}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}${pathFor("en", page)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor("es", page)}" />`,
    ...(page === "home" ? [`<script type="application/ld+json">${jsonLd}</script>`] : []),
  ]
    .map((tag) => `    ${tag}`)
    .join("\n");
}

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

for (const { lang, page, outDir, url } of pages) {
  const seo = pageSeo(lang, page);
  const appHtml = renderToString(<App initialLang={lang} initialPage={page} />);

  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${seo.title}</title>`)
    .replace("</head>", `${headTags(lang, page, url)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  console.log(`prerendered [${lang}] -> dist/${path.relative(distDir, path.join(outDir, "index.html"))}`);
}
