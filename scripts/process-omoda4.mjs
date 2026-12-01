import sharp from "sharp";
import { mkdirSync } from "fs";
import { join } from "path";

const SRC = "C:/Users/sharl/Downloads/OMODA 4 ev";
const DEST = "./public/brand/omoda-4";

mkdirSync(DEST, { recursive: true });

const jobs = [
  { src: "1795685444-Omoda_4_EV_Long_Range_Urban2.webp", out: "omoda4-hero.webp", w: 1400 },
  { src: "images (5).jpg",   out: "omoda4-front.webp",       w: 1200 },
  { src: "images (6).jpg",   out: "omoda4-rear-night.webp",  w: 1200 },
  { src: "images (1).jpg",   out: "omoda4-road.webp",        w: 1200 },
  { src: "images (4).jpg",   out: "omoda4-night-city.webp",  w: 1200 },
  { src: "images.jpg",       out: "omoda4-launch.webp",      w: 1200 },
  { src: "images (9).jpg",   out: "omoda4-rear-launch.webp", w: 1200 },
  { src: "images (3).jpg",   out: "omoda4-interior.webp",    w: 1000 },
  { src: "images (7).jpg",   out: "omoda4-cockpit.webp",     w: 1000 },
];

for (const job of jobs) {
  try {
    await sharp(join(SRC, job.src))
      .resize(job.w, null, { withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(join(DEST, job.out));
    console.log("OK", job.out);
  } catch (e) {
    console.error("FAIL", job.src, e.message);
  }
}
