import "./style.css";
import "./sections/projects";
import "./sections/experience";
import "./sections/contact";
import "./sections/footer";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */

const navToggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
const mobilePanel = document.querySelector<HTMLElement>("#mobile-menu");

function setMobileMenu(open: boolean): void {
  if (!navToggle || !mobilePanel) return;
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  mobilePanel.dataset.open = String(open);
}

if (navToggle && mobilePanel) {
  navToggle.addEventListener("click", () => {
    setMobileMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  mobilePanel.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setMobileMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setMobileMenu(false);
      navToggle.focus();
    }
  });
}

/* ------------------------------------------------------------------ */
/* Active section highlighting                                         */
/* ------------------------------------------------------------------ */

const navLinks = document.querySelectorAll<HTMLAnchorElement>(
  'a[href^="#"], a[href^="/#"]'
);
const sectionFor = (id: string): HTMLElement | null =>
  document.querySelector<HTMLElement>(`#${CSS.escape(id)}`);

function setActiveSection(id: string): void {
  navLinks.forEach((link) => {
    const target = link.getAttribute("href")?.replace(/^\//, "").slice(1);
    if (target === id) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

const observedSections = Array.from(
  document.querySelectorAll<HTMLElement>("main section[id]")
);

if ("IntersectionObserver" in window && observedSections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
  );
  observedSections.forEach((section) => sectionObserver.observe(section));
}

/* ------------------------------------------------------------------ */
/* Back to top                                                         */
/* ------------------------------------------------------------------ */

const backToTop = document.querySelector<HTMLButtonElement>(".back-to-top");

if (backToTop) {
  const toggleBackToTop = (): void => {
    backToTop.dataset.visible = String(window.scrollY > 600);
  };
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

/* ------------------------------------------------------------------ */
/* Smooth anchor scrolling with focus management                       */
/* ------------------------------------------------------------------ */

document.addEventListener("click", (event) => {
  const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!anchor) return;
  const id = anchor.getAttribute("href")!.slice(1);
  if (!id) return;
  const target = sectionFor(id) ?? document.getElementById(id);
  if (!target) return;

  event.preventDefault();
  target.setAttribute("tabindex", "-1");
  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start"
  });
  target.focus({ preventScroll: true });
  history.pushState(null, "", `#${id}`);
  setMobileMenu(false);
});

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                        */
/* ------------------------------------------------------------------ */

const revealTargets = document.querySelectorAll<HTMLElement>(".js-reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
}
