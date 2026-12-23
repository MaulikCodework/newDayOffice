// Downloads the real photos and logos from the Figma "About us" design
// into public/assets/images, replacing the grey placeholders.
//
// Run:  npm run assets
//
// The Figma asset links are temporary (about 7 days). If this script reports
// download errors later, ask Claude to fetch fresh links from Figma and update
// BASE below.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = "https://www.figma.com/api/mcp/asset/71566bf6-0fbe-4f06-b05b-a786fe6e1a49";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "images");

// local file  ->  file name in Figma
const ASSETS = {
  // team photos
  "team/matt-brady.png": "65c43c8c8cba068e.png",
  "team/priscilla-tynch.png": "94f62ac6e39a2620.png",
  "team/kevin-smith.png": "5ed49d16b0ab8eb5.png",
  "team/matt-poland.png": "8c86d3434ecce3ca.png",
  "team/alisa-ritter.png": "bb7708d3b90f9fa2.png",
  "team/kim-zoladkiewicz.png": "699fb6fe7afd01d6.png",
  "team/chuck-brady.png": "ee69c072cc688a7b.png",
  // story section
  "group-photo.png": "b373ca7f08ec6af4.png",
  // brand
  "logo.svg": "af67c200f6c09a7f.svg",
  "logo-footer.svg": "e8f9c8aaa81f6c51.svg",
  "nd-mark.svg": "0c2ebdfb172cf90e.svg",
  // partners
  "partners/newc12-logo.png": "b8f893dd5391b8ad.png",
  "partners/swam-logo.png": "23ab092a6c968324.png",
  "partners/gsa-logo.png": "3b61859b935e29ab.png",
  "partners/chamber-logo.png": "05b3d035bae01c62.png",
  "partners/iida-logo.png": "d3bebdbe30e0a76d.png",
  "partners/partner-logo-6.png": "bc8408818eed5884.png",
  // causes
  "causes/cause-logo-1.png": "d5a2480d1833e362.png",
  "causes/cause-logo-2.png": "740efab1b71b988c.png",
  "causes/cause-logo-3.png": "cc1a45c0d270eee8.png",
  "causes/cause-logo-4.png": "941c9f7afa3ef649.png",
};

let ok = 0;
let failed = 0;

for (const [local, remote] of Object.entries(ASSETS)) {
  const target = join(OUT, local);
  try {
    const res = await fetch(`${BASE}/${remote}`, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 100) throw new Error("file is empty");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, bytes);
    console.log(`ok      ${local}  (${Math.round(bytes.length / 1024)} KB)`);
    ok++;
  } catch (err) {
    console.log(`FAILED  ${local}  ${err.message}`);
    failed++;
  }
}

console.log(`\n${ok} downloaded, ${failed} failed.`);
if (failed > 0) process.exitCode = 1;
