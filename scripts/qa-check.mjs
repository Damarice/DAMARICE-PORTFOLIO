/**
 * FEAT-005 dev-only QA: starts `vite preview` and runs headless Chrome checks
 * against the built site. Run: node scripts/qa-check.mjs
 */
import { spawn } from "node:child_process";
import puppeteer from "puppeteer-core";

const PORT = 4317;
const BASE = `http://localhost:${PORT}`;

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  process.env.LOCALAPPDATA + "\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];
import { existsSync, readFileSync } from "node:fs";
const chromePath = chromeCandidates.find((p) => p && existsSync(p));
if (!chromePath) {
  console.error("NO_BROWSER");
  process.exit(1);
}

const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(PORT), "--strictPort"], {
  stdio: "ignore",
  shell: false,
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ready = false;
for (let i = 0; i < 40; i++) {
  await sleep(500);
  try {
    const res = await fetch(`${BASE}/`);
    if (res.ok) { ready = true; break; }
  } catch {}
}
if (!ready) {
  console.error("SERVER_NOT_READY");
  server.kill();
  process.exit(1);
}

const failures = [];
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
  if (!ok) failures.push(name);
};

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  // Static files
  for (const path of ["/robots.txt", "/sitemap.xml", "/favicon.svg", "/favicon.ico", "/favicon-32.png", "/apple-touch-icon.png", "/og-image.jpg"]) {
    const res = await fetch(`${BASE}${path}`);
    check(`GET ${path} 200`, res.status === 200, `status ${res.status}`);
  }

  const page = await browser.newPage();
  await page.goto(BASE, { waitUntil: "networkidle0", timeout: 30000 });

  // Head metadata
  const head = await page.evaluate(() => {
    const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content ?? "";
    const og = (p) => document.querySelector(`meta[property="${p}"]`)?.content ?? "";
    return {
      title: document.title,
      description: meta("description"),
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      twitterCard: meta("twitter:card"),
      ogTitle: og("og:title"),
      ogType: og("og:type"),
      ogUrl: og("og:url"),
      ogImage: og("og:image"),
      themeColor: meta("theme-color"),
      jsonld: !!document.querySelector('script[type="application/ld+json"]'),
      h1Count: document.querySelectorAll("h1").length,
      faviconSvg: !!document.querySelector('link[rel="icon"][href="/favicon.svg"]'),
      preconnect: !!document.querySelector('link[rel="preconnect"][href*="fonts.googleapis"]'),
    };
  });
  check("title", head.title === "Damarice Menganyi — Software Developer | Frontend Specialist", head.title);
  check("meta description", head.description.length > 50);
  check("canonical", head.canonical === "https://damaricemenganyi.netlify.app/", head.canonical);
  check("og:title/og:type/og:url/og:image", head.ogTitle && head.ogType === "website" && head.ogUrl === "https://damaricemenganyi.netlify.app/" && head.ogImage.endsWith("/og-image.jpg"));
  check("twitter:card summary_large_image", head.twitterCard === "summary_large_image");
  check("theme-color", head.themeColor === "#f7f6f2");
  check("JSON-LD Person", head.jsonld);
  check("exactly one h1", head.h1Count === 1, `count ${head.h1Count}`);
  check("favicon svg link", head.faviconSvg);
  check("font preconnect", head.preconnect);

  // Sections render
  const sections = await page.evaluate(() =>
    ["home", "about", "skills", "projects", "experience", "contact"].map((id) => {
      const el = document.getElementById(id);
      return { id, ok: !!el && el.textContent.trim().length > 40 };
    })
  );
  for (const s of sections) check(`section #${s.id} renders`, s.ok);
  check("footer renders", await page.evaluate(() => (document.getElementById("site-footer")?.textContent.trim().length ?? 0) > 10));

  // Landmarks + heading order + aria labels
  const a11y = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4")).map((h) => Number(h.tagName[1]));
    let orderOk = true;
    headings.forEach((lvl, i) => { if (i > 0 && lvl > headings[i - 1] + 1) orderOk = false; });
    const iconLinks = Array.from(document.querySelectorAll("a")).filter((a) => !a.textContent.trim() && a.querySelector("svg"));
    const unlabeled = iconLinks.filter((a) => !a.getAttribute("aria-label"));
    return {
      landmarks: !!document.querySelector("header nav") && !!document.querySelector("main") && !!document.querySelector("footer"),
      orderOk,
      unlabeledIconLinks: unlabeled.length,
      skipLink: !!document.querySelector(".skip-link"),
      backToTop: !!document.querySelector(".back-to-top[aria-label]"),
      menuToggleLabel: !!document.querySelector(".nav-toggle[aria-label]"),
      imgsMissingAlt: Array.from(document.images).filter((i) => !i.alt).length,
    };
  });
  check("landmarks (header/main/footer/nav)", a11y.landmarks);
  check("heading order", a11y.orderOk);
  check("icon-only links have aria-labels", a11y.unlabeledIconLinks === 0, `${a11y.unlabeledIconLinks} unlabeled`);
  check("skip link", a11y.skipLink);
  check("back-to-top aria-label", a11y.backToTop);
  check("menu toggle aria-label", a11y.menuToggleLabel);
  check("all images have alt", a11y.imgsMissingAlt === 0);

  // Project images load (scroll first so lazy images trigger)
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await sleep(800);
  const imgs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#featured-projects img, #client-projects img")).map((i) => ({
      src: i.getAttribute("src"),
      loaded: i.complete && i.naturalWidth > 0,
      dims: !!(i.getAttribute("width") && i.getAttribute("height")),
      lazy: i.loading === "lazy",
    }))
  );
  check("14 project images", imgs.length === 14, `found ${imgs.length}`);
  check("all project images load", imgs.every((i) => i.loaded));
  check("images have width/height + lazy", imgs.every((i) => i.dims && i.lazy));

  // Focus-visible + reduced motion CSS in built stylesheet
  const { globSync } = await import("node:fs");
  const cssFiles = globSync("dist/assets/*.css");
  const css = cssFiles.map((f) => readFileSync(f, "utf8")).join("\n");
  check(":focus-visible rule", css.includes(":focus-visible"));
  check("prefers-reduced-motion rule", css.includes("prefers-reduced-motion"));

  // Overflow at breakpoints
  for (const w of [360, 768, 1280, 1920]) {
    await page.setViewport({ width: w, height: 900 });
    await sleep(150);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`no horizontal overflow @${w}px`, overflow <= 0, `delta ${overflow}px`);
  }
  await page.setViewport({ width: 1280, height: 900 });

  // Mobile menu at 360
  await page.setViewport({ width: 360, height: 800 });
  await sleep(150);
  const menuOk = await page.evaluate(() => {
    const btn = document.querySelector(".nav-toggle");
    if (!btn) return false;
    btn.click();
    const open = document.getElementById("mobile-menu").dataset.open === "true";
    const link = document.querySelector("#mobile-menu a");
    const visible = link && link.offsetHeight > 0;
    btn.click();
    return open && visible && document.getElementById("mobile-menu").dataset.open === "false";
  });
  check("mobile menu toggles at 360px", menuOk);

  // Contact section: mailto CTA present, no form/data-netlify
  const contact = await page.evaluate(() => ({
    hasMailto: !!document.querySelector('#contact a[href^="mailto:menganyidamarice@gmail.com"]'),
    hasNoForm: !document.querySelector("#contact form"),
    hasNoNetlify: !document.querySelector("[data-netlify]"),
    navMailtoOrAnchor: !!(document.querySelector('header a[href^="mailto:"]') || document.querySelector('header a[href="#contact"]')),
    heroMailto: !!document.querySelector('#home a[href^="mailto:"]'),
    footerMailto: !!document.querySelector('#site-footer a[href^="mailto:"]'),
  }));
  check("contact section has mailto link", contact.hasMailto);
  check("contact section has no form element", contact.hasNoForm);
  check("no data-netlify anywhere", contact.hasNoNetlify);
  check("nav has Get In Touch (anchor or mailto)", contact.navMailtoOrAnchor);
  check("hero has mailto CTA", contact.heroMailto);
  check("footer has mailto link", contact.footerMailto);

  // Skills: at least 6 groups
  const skillGroups = await page.evaluate(() => document.querySelectorAll(".skill-group").length);
  check("at least 6 skill groups", skillGroups >= 6, `found ${skillGroups}`);

  // Hero eyebrow contains "Frontend Specialist"
  const eyebrow = await page.evaluate(() => document.querySelector(".eyebrow")?.textContent ?? "");
  check("hero eyebrow contains Frontend Specialist", eyebrow.includes("Frontend Specialist"), eyebrow);

  // Experience: at least 3 timeline entries
  const timelineCount = await page.evaluate(() => document.querySelectorAll(".timeline-item").length);
  check("at least 3 experience timeline entries", timelineCount >= 3, `found ${timelineCount}`);

  await page.close();
} finally {
  await browser.close();
  server.kill();
}

console.log(failures.length === 0 ? "ALL_CHECKS_PASSED" : `FAILURES: ${failures.join(", ")}`);
process.exit(failures.length === 0 ? 0 : 1);
