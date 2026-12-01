/**
 * Renders the site footer into the #site-footer landmark in index.html,
 * with the current year for the copyright line.
 */
const githubIcon = `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.35.78 1.05.78 2.12v3.15c0 .3.21.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
              </svg>`;

const linkedinIcon = `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z"/>
              </svg>`;

const emailIcon = `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="m3 7 9 6 9-6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>`;

function render(): void {
  const root = document.getElementById("site-footer");
  if (!root) return;
  const year = new Date().getFullYear();
  root.innerHTML = `
        <div class="section-shell flex flex-col items-center gap-5 py-10 text-center">
          <div>
            <p class="font-display text-base font-bold tracking-tight text-ink">Damarice Menganyi</p>
            <p class="mt-1 text-sm text-ink-soft">Software Developer / Frontend Specialist</p>
          </div>
          <ul class="flex items-center gap-3">
            <li>
              <a class="footer-social" href="https://github.com/Damarice" aria-label="GitHub profile (opens in a new tab)" target="_blank" rel="noopener noreferrer">
                ${githubIcon}
              </a>
            </li>
            <li>
              <a class="footer-social" href="https://www.linkedin.com/in/damaricemenganyi" aria-label="LinkedIn profile (opens in a new tab)" target="_blank" rel="noopener noreferrer">
                ${linkedinIcon}
              </a>
            </li>
            <li>
              <a class="footer-social" href="mailto:menganyidamarice@gmail.com" aria-label="Email Damarice">
                ${emailIcon}
              </a>
            </li>
          </ul>
          <p class="text-sm text-ink-muted">&copy; ${year} Damarice Menganyi. All rights reserved.</p>
        </div>`;
}

render();
