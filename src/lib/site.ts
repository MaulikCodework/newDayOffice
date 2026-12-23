import { getEntry } from "astro:content";

/** Site-wide settings (menu, footer text) edited in the CMS. */
export async function getSite() {
  const entry = await getEntry("settings", "site");
  if (!entry) throw new Error("Missing file: src/content/settings/site.json");
  return entry.data;
}

/** Turns a Figma crop {w,h,l,t} into inline CSS variables. */
export function cropVars(prefix: string, c?: { w: string; h: string; l: string; t: string }) {
  if (!c) return "";
  return `--${prefix}w:${c.w};--${prefix}h:${c.h};--${prefix}l:${c.l};--${prefix}t:${c.t};`;
}
