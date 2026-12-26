/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BUSINESS } from "./site";

const STORAGE_KEY = "workway-last-visit";

/** Reports a landing visit to the app, at most once per calendar day per browser. */
export function reportVisit(): void {
  // Local development and previews must not count as visits.
  if (window.location.hostname !== new URL(BUSINESS.site).hostname) return;

  try {
    const now = new Date();
    const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    if (localStorage.getItem(STORAGE_KEY) === today) return;
    // Stored before sending: if storage is blocked this throws and nothing is sent,
    // since the once-a-day limit could not be honoured.
    localStorage.setItem(STORAGE_KEY, today);
    navigator.sendBeacon(`${BUSINESS.app}api/visita?origen=landing`);
  } catch {
    // Counting visits must never affect the page.
  }
}
