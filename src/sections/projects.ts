import { clientProjects, featuredProjects } from "../data/projects";

/**
 * Renders the projects section content into the #featured-projects and
 * #client-projects landmarks in index.html. Runs synchronously on import,
 * before main.ts wires up scroll-reveal and section observers.
 */

const externalAttrs = ' target="_blank" rel="noopener noreferrer"';

function techList(tech: string[], label: string): string {
  return `
            <h4 class="sr-only">${label}</h4>
            <ul class="mt-4 flex flex-wrap gap-2">
              ${tech
                .map(
                  (t) =>
                    `<li class="tech-pill">${t}</li>`
                )
                .join("\n              ")}
            </ul>`;
}

function featuredEntry(
  project: (typeof featuredProjects)[number],
  index: number
): string {
  const imageFirst = index % 2 === 0;
  const media = `
          <a
            class="project-media js-reveal"
            href="${project.liveUrl}"${externalAttrs}
            aria-label="Visit ${project.name} live site (opens in a new tab)"
          >
            <img
              src="${project.screenshot}"
              alt="${project.alt}"
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </a>`;

  const body = `
          <div class="project-body js-reveal">
            <p class="eyebrow mb-3">Featured project</p>
            <h3 class="project-title" id="featured-project-${index}-title">${project.name}</h3>
            <p class="mt-4 text-ink-soft">${project.description}</p>
            ${techList(project.tech, "Technologies used")}
            <div class="mt-6 flex flex-wrap gap-3">
              <a class="btn btn-primary btn-sm" href="${project.liveUrl}"${externalAttrs}>
                Visit live site
              </a>
              <a class="btn btn-secondary btn-sm" href="${project.repoUrl}"${externalAttrs}>
                View on GitHub
              </a>
            </div>
            <div class="mt-6 rounded-lg border border-line bg-white p-5 shadow-card">
              <h4 class="text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
                My contribution
              </h4>
              <p class="mt-2.5 text-sm text-ink-soft">${project.contribution}</p>
            </div>
          </div>`;

  return `
        <article aria-labelledby="featured-project-${index}-title">
          <div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            ${imageFirst ? media + body : body + media}
          </div>
        </article>`;
}

function clientEntry(project: (typeof clientProjects)[number]): string {
  const shortAlt = project.alt.replace(/^Homepage of /, "");
  return `
          <li class="js-reveal">
            <a
              class="client-card"
              href="${project.liveUrl}"${externalAttrs}
              aria-label="Visit ${project.name} live site (opens in a new tab)"
            >
              <img
                src="${project.screenshot}"
                alt="Screenshot of the ${shortAlt}"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <div class="p-5">
                <h3 class="text-base font-semibold">${project.name}</h3>
                <p class="mt-2 text-sm text-ink-soft">${project.description}</p>
                <span class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Visit live site
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          </li>`;
}

function render(): void {
  const featuredRoot = document.getElementById("featured-projects");
  const clientRoot = document.getElementById("client-projects");

  if (featuredRoot) {
    featuredRoot.innerHTML = featuredProjects
      .map((p, i) => featuredEntry(p, i))
      .join("\n");
  }

  if (clientRoot) {
    clientRoot.innerHTML = clientProjects
      .map((p) => clientEntry(p))
      .join("\n");
  }
}

render();
