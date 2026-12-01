import { experienceEntries } from "../data/experience";

/**
 * Renders the experience timeline into the #experience-list landmark in
 * index.html. Runs synchronously on import, before main.ts wires up
 * scroll-reveal and section observers.
 */
function entry(e: (typeof experienceEntries)[number], index: number): string {
  const points = e.points
    .map((p) => `<li>${p}</li>`)
    .join("\n              ");
  return `
        <li class="timeline-item js-reveal" aria-labelledby="experience-role-${index}">
          <div class="timeline-marker" aria-hidden="true">
            <span class="timeline-dot${e.current ? " timeline-dot-current" : ""}"></span>
          </div>
          <div class="timeline-card">
            <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 id="experience-role-${index}" class="timeline-role">${e.role}</h3>
              <p class="timeline-period">${e.period}${e.current ? ' <span class="timeline-badge">Current</span>' : ""}</p>
            </div>
            <p class="mt-1.5 text-sm font-medium text-ink-soft">
              ${e.org} · ${e.location}
            </p>
            <ul class="mt-4 space-y-2.5 text-ink-soft">
              ${points}
            </ul>
          </div>
        </li>`;
}

function render(): void {
  const root = document.getElementById("experience-list");
  if (root) {
    root.innerHTML = experienceEntries.map((e, i) => entry(e, i)).join("\n");
  }
}

render();
