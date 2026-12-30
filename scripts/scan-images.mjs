// scripts/scan-images.mjs
import fs from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public", "images");
const outFile = path.join(process.cwd(), "src", "data", "image-manifest.json");

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

function titleFromFilename(filename) {
  const base = path.parse(filename).name;
  return base
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function scanDir(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXT.has(ext)) {
        files.push({
          file: entry.name,
          caption: titleFromFilename(entry.name),
        });
      }
    }
  }
  return files.sort((a, b) =>
    a.file.localeCompare(b.file, undefined, { numeric: true })
  );
}

const manifest = {
  generatedAt: "2026",
  general: [],
  divisions: {},
  hero: {},
  team: [],
  divisionLogos: [],
  hasMainLogo: false,
};

manifest.hasMainLogo = fs.existsSync(path.join(publicDir, "logos", "main-logo.png"));

// Team photos
const teamDir = path.join(publicDir, "team");
if (fs.existsSync(teamDir)) {
  for (const entry of fs.readdirSync(teamDir)) {
    if (IMAGE_EXT.has(path.extname(entry).toLowerCase())) {
      manifest.team.push(`/images/team/${entry}`);
    }
  }
}

// Hero banners
const heroDir = path.join(publicDir, "hero");
if (fs.existsSync(heroDir)) {
  for (const entry of fs.readdirSync(heroDir)) {
    if (IMAGE_EXT.has(path.extname(entry).toLowerCase())) {
      const key = path.parse(entry).name;
      manifest.hero[key] = `/images/hero/${entry}`;
    }
  }
}

// General gallery
manifest.general = scanDir(path.join(publicDir, "gallery", "general")).map((item) => ({
  src: `/images/gallery/general/${item.file}`,
  caption: item.caption,
}));

// Division galleries
const galleryRoot = path.join(publicDir, "gallery");
if (fs.existsSync(galleryRoot)) {
  for (const entry of fs.readdirSync(galleryRoot, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== "general") {
      const slug = entry.name;
      const items = scanDir(path.join(galleryRoot, slug));
      manifest.divisions[slug] = items.map((item) => ({
        src: `/images/gallery/${slug}/${item.file}`,
        caption: item.caption,
      }));
    }
  }
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2), "utf-8");

console.log(
  `[scan-images] Done! General: ${manifest.general.length} | Divisions: ${
    Object.keys(manifest.divisions).length
  } | Hero: ${Object.keys(manifest.hero).length}`
);