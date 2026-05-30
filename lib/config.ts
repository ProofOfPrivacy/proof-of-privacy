/**
 * Site configuration.
 * Replace APPLY_URL with the live Airtable application URL.
 */

export const APPLY_URL =
  process.env.NEXT_PUBLIC_APPLY_URL ??
  "https://airtable.com/REPLACE_WITH_YOUR_AIRTABLE_FORM";

export const APPLY_URL_PRIVACY =
  process.env.NEXT_PUBLIC_APPLY_URL_PRIVACY ?? APPLY_URL;

export const SITE = {
  domain: "starknet.io/proof",
  twitter: "https://x.com/Starknet",
  contact: "mailto:proof@starknet.io",
};

/**
 * Investor / VC partners shown on the Proof of Privacy page.
 * Drop logo PNG/SVGs into `/public/partners/` with the matching `slug.png` filename
 * (e.g. `animoca-ventures.png`). If a logo is missing the wordmark falls back to text.
 */
export const PARTNERS: { name: string; slug: string }[] = [
  { name: "Animoca Ventures", slug: "animoca-ventures" },
  { name: "Archetype", slug: "archetype" },
  { name: "Blockwall", slug: "blockwall" },
  { name: "Borderless Capital", slug: "borderless" },
  { name: "Draper Associates", slug: "draper-associates" },
  { name: "Frachtis", slug: "frachtis" },
  { name: "Pantera Capital", slug: "pantera" },
  { name: "PL Capital", slug: "pl-capital" },
  { name: "WAGMI Ventures", slug: "wagmi-ventures" },
  { name: "Big Brain Holdings", slug: "big-brain-holdings" },
  { name: "Dracoon Ventures", slug: "dracoon-ventures" },
  { name: "GSR Ventures", slug: "gsr-ventures" },
  { name: "Rayo Capital", slug: "rayo-capital" },
  { name: "Nascent", slug: "nascent" },
];
