/**
 * Chance (Chance Brothers, later Chance-Pilkington, United Kingdom) optical glass dispersion entries.
 *
 * Chance named its glasses by type letters and the six-digit code: DEDF is double extra dense flint. The rows come from
 * a legacy library, because no first-party Chance data file is available. Codes are left out so six-digit annotations
 * keep resolving to the rows they name.
 */

import type { GlassEntry } from "../glassCatalogTypes.js";

export const CHANCE_GLASS_ENTRIES: readonly GlassEntry[] = [
  /* Reproduces GB 696,902 B2 and C2 at their printed precision (nD 1.748 / V 27.8). */
  {
    name: "DEDF748278",
    vendor: "Chance",
    polynomial: [2.9388535, -0.0091993057, 0.037276572, 0.0015534284, -0.00001901527, 0.000010506925],
    nd: 1.748418,
    vd: 27.85,
    PgF: 0.603,
    source:
      "Legacy Chance glass library (CHANCE.DAT, DEDF748278 record) distributed with the open-source Koko / KDP-2 lens design program, https://github.com/dinosauria123/Koko (accessed 2026-12-24); six-term A0-A5 dispersion formula for the discontinued glass, not a current publication.",
  },
];
