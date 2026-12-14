/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Language } from "./i18n";

/** Public business / contact details shown on the site and in the legal pages. */
export const BUSINESS = {
  brand: "WorkwayTech",
  operator: "Eli Benson Vasquez Hernandez",
  email: "contacto@workwaytech.com",
  phoneDisplay: "+52 664 483 9595",
  phoneE164: "+526644839595",
  whatsappUrl: "https://wa.me/526644839595",
  city: "Tijuana, Baja California, México",
  site: "https://workwaytech.com",
  app: "https://app.workwaytech.com/",
};

export type Page = "home" | "terms" | "privacy" | "refunds";

export const PAGES: Page[] = ["home", "terms", "privacy", "refunds"];

const PATHS: Record<Language, Record<Page, string>> = {
  es: { home: "/", terms: "/terminos/", privacy: "/privacidad/", refunds: "/reembolsos/" },
  en: { home: "/en/", terms: "/en/terms/", privacy: "/en/privacy/", refunds: "/en/refunds/" },
};

export function pathFor(lang: Language, page: Page): string {
  return PATHS[lang][page];
}

export function detectPage(pathname: string): Page {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  for (const lang of ["es", "en"] as Language[]) {
    for (const page of PAGES) {
      if (page !== "home" && PATHS[lang][page] === clean) return page;
    }
  }
  return "home";
}

export function whatsappLink(message: string): string {
  return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
