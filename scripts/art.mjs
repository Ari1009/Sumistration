// Turns every picture in art/phone, art/laptop and art/profile into small, fast
// copies for the site, plus a clean full-size file for downloads.
// It runs before every build, so adding a picture to a folder is all it takes.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = process.env.ART_DIR ?? "art";
const OUT = "public/art";
const WIDTHS = [480, 960, 1600];
const TYPES = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".tif", ".tiff"]);
const byName = new Intl.Collator("en", { numeric: true }).compare;

const title = (file) => {
  const words = path.parse(file).name.replace(/^\d+[-_. ]*/, "").replace(/[-_]+/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1) : "Untitled";
};
const slug = (file) => path.parse(file).name.toLowerCase().replace(/^\d+[-_. ]*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "art";

async function one(volume, file, used) {
  const input = path.join(SRC, volume, file);
  let id = slug(file);
  while (used.has(id)) id += "-2";
  used.add(id);
  const base = `${volume}/${id}`;
  const img = sharp(input).rotate();
  const { width, height } = (await img.clone().toBuffer({ resolveWithObject: true })).info;

  // Re-saving drops hidden details such as the camera's location.
  const keepPng = !(await img.stats()).isOpaque;
  const full = `${base}.${keepPng ? "png" : "jpg"}`;
  await (keepPng ? img.clone().png() : img.clone().flatten({ background: "#fff" }).jpeg({ quality: 94, chromaSubsampling: "4:4:4" })).toFile(path.join(OUT, full));

  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
  await Promise.all(widths.map((w) => img.clone().resize({ width: w }).webp({ quality: 80 }).toFile(path.join(OUT, `${base}-${w}.webp`))));
  for (const f of [full, ...widths.map((w) => `${base}-${w}.webp`)]) made.add(path.normalize(f));
  return { id, title: title(file), width, height, full: `/art/${full}`, sizes: widths.map((w) => ({ w, src: `/art/${base}-${w}.webp` })) };
}

const made = new Set();
const list = {};
for (const volume of ["phone", "laptop", "profile"]) {
  await fs.mkdir(path.join(OUT, volume), { recursive: true });
  const files = (await fs.readdir(path.join(SRC, volume)).catch(() => [])).filter((f) => TYPES.has(path.extname(f).toLowerCase())).sort(byName);
  const used = new Set();
  list[volume] = [];
  for (const f of files) list[volume].push(await one(volume, f, used));
}
for (const f of await fs.readdir(OUT, { recursive: true })) if (path.extname(f) && !made.has(path.normalize(f))) await fs.rm(path.join(OUT, f));
await fs.writeFile("src/art.json", JSON.stringify(list, null, 1));
console.log("Pictures ready:", Object.entries(list).map(([k, v]) => `${k} ${v.length}`).join(", "));
