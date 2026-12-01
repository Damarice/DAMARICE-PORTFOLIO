/**
 * Captures real above-the-fold screenshots (1280x800) from the live project
 * sites using the locally installed Chrome, then compresses each to WebP in
 * public/img/projects/. Run with: node scripts/capture-screenshots.mjs
 */
import { mkdir, rm, writeFile, access } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT_DIR = path.resolve("public/img/projects");
const TMP_DIR = path.resolve(".tmp-captures");

const SITES = [
  { slug: "seedpower", url: "https://seedpower-foundation.vercel.app/" },
  { slug: "africacsid", url: "https://africacsid.vercel.app/" },
  { slug: "dabecks", url: "https://dabecks.vercel.app/" },
  { slug: "mywebbworks", url: "https://www.mywebbworks.com/" },
  { slug: "serenesephere", url: "https://serenesephere.com/" },
  { slug: "welstand", url: "https://welstandhealth.co.ke/" },
  { slug: "sylverkerry", url: "https://sylverkerryimages.netlify.app/" },
  { slug: "tradewings", url: "https://tradewings.netlify.app/" },
  { slug: "insightpathways", url: "https://insightpathways.netlify.app/" },
  { slug: "pestwipe", url: "https://pestwipeandhygiene.co.ke/" },
  { slug: "maishayangu", url: "https://maishayangu.org/" },
  { slug: "barakamentalhealth", url: "https://barakamentalhealth.org/" },
  { slug: "unikampuslink", url: "https://unikampuslink.co.ke/" },
  { slug: "fiscalhub", url: "https://fiscalhub.org/" },
];

await rm(TMP_DIR, { recursive: true, force: true });
await mkdir(TMP_DIR, { recursive: true });
await mkdir(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const results = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });

  for (const site of SITES) {
    const pngPath = path.join(TMP_DIR, `${site.slug}.png`);
    const webpPath = path.join(OUT_DIR, `${site.slug}.webp`);
    // Skip sites that already have a screenshot.
    try {
      await access(webpPath);
      const meta = await sharp(webpPath).metadata();
      results.push({ slug: site.slug, ok: true, bytes: 0, w: meta.width, h: meta.height, skipped: true });
      continue;
    } catch { /* not found — capture it */ }
    try {
      await page
        .goto(site.url, { waitUntil: "networkidle2", timeout: 30000 })
        .catch(() => page.goto(site.url, { waitUntil: "load", timeout: 30000 }))
        .catch(() => page.goto(site.url, { waitUntil: "domcontentloaded", timeout: 30000 }));
      // Give late assets (sliders, web fonts, analytics beacons) a moment to settle.
      await new Promise((r) => setTimeout(r, 6000));
      await page.screenshot({ path: pngPath, type: "png" });

      const info = await sharp(pngPath)
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(webpPath);

      const meta = await sharp(webpPath).metadata();
      results.push({
        slug: site.slug,
        ok: true,
        bytes: info.size,
        w: meta.width,
        h: meta.height,
      });
    } catch (err) {
      results.push({ slug: site.slug, ok: false, error: String(err) });
    }
  }
} finally {
  await browser.close();
  await rm(TMP_DIR, { recursive: true, force: true });
}

for (const r of results) {
  if (r.ok) {
    const tag = r.skipped ? "SKIP" : "PASS";
    console.log(`${tag} ${r.slug}: ${r.w}x${r.h} ${(r.bytes / 1024).toFixed(0)} KB`);
  } else {
    console.error(`FAIL ${r.slug}: ${r.error}`);
  }
}
const failed = results.filter((r) => !r.ok);
if (failed.length > 0) process.exitCode = 1;
