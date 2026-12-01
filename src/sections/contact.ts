/**
 * Contact form behaviour: client-side validation (required name, email
 * format, required message) and submission to Netlify Forms via a fetch
 * POST to "/" with the form-name field.
 *
 * Honesty rules:
 * - Success is only shown when the POST to "/" actually returns ok
 *   (Netlify Forms responds 200 after processing a detected form).
 * - In a local/dev context the form is never "submitted": a clear
 *   fallback pointing to email is shown instead.
 * - Any non-ok response shows an honest error with the direct email link.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const form = document.querySelector<HTMLFormElement>("#contact-form");

interface FieldCheck {
  input: HTMLInputElement | HTMLTextAreaElement;
  errorEl: HTMLElement | null;
  validate: (value: string) => string | null; // returns error message or null
}

function setError(input: HTMLInputElement | HTMLTextAreaElement, errorEl: HTMLElement | null, message: string | null): void {
  if (!errorEl) return;
  if (message) {
    errorEl.textContent = message;
    errorEl.classList.add("is-visible");
    input.setAttribute("aria-invalid", "true");
    input.classList.add("field-invalid");
  } else {
    errorEl.textContent = "";
    errorEl.classList.remove("is-visible");
    input.removeAttribute("aria-invalid");
    input.classList.remove("field-invalid");
  }
}

if (form) {
  const statusEl = document.getElementById("form-status");
  const submitBtn = form.querySelector<HTMLButtonElement>("button[type='submit']");

  const nameInput = form.querySelector<HTMLInputElement>("#contact-name");
  const emailInput = form.querySelector<HTMLInputElement>("#contact-email");
  const messageInput = form.querySelector<HTMLTextAreaElement>("#contact-message");

  const checks: FieldCheck[] = [];
  if (nameInput) {
    checks.push({
      input: nameInput,
      errorEl: document.getElementById("contact-name-error"),
      validate: (v) => (v.trim().length >= 2 ? null : "Please enter your name.")
    });
  }
  if (emailInput) {
    checks.push({
      input: emailInput,
      errorEl: document.getElementById("contact-email-error"),
      validate: (v) => (EMAIL_RE.test(v.trim()) ? null : "Please enter a valid email address.")
    });
  }
  if (messageInput) {
    checks.push({
      input: messageInput,
      errorEl: document.getElementById("contact-message-error"),
      validate: (v) => (v.trim().length >= 10 ? null : "Please enter a message (at least 10 characters).")
    });
  }

  checks.forEach(({ input, errorEl, validate }) => {
    input.addEventListener("blur", () => {
      if (input.value.trim() !== "") setError(input, errorEl, validate(input.value));
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") setError(input, errorEl, validate(input.value));
    });
  });

  function showStatus(kind: "error" | "info", html: string): void {
    if (!statusEl) return;
    statusEl.className = `form-status is-${kind}`;
    statusEl.innerHTML = html;
  }

  function devFallback(): void {
    const email = "menganyidamarice@gmail.com";
    showStatus(
      "info",
      `This form only works on the live site (it is processed by Netlify Forms). ` +
      `You're viewing a local build — please email me directly at ` +
      `<a class="text-accent underline" href="mailto:${email}">${email}</a> instead.`
    );
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    let hasInvalid = false;
    let focusTarget: HTMLInputElement | HTMLTextAreaElement | null = null;
    checks.forEach(({ input, errorEl, validate }) => {
      const message = validate(input.value);
      setError(input, errorEl, message);
      if (message) {
        hasInvalid = true;
        if (!focusTarget) focusTarget = input;
      }
    });
    if (hasInvalid) {
      (focusTarget as HTMLInputElement | HTMLTextAreaElement | null)?.focus();
      if (statusEl) {
        statusEl.className = "";
        statusEl.textContent = "";
      }
      return;
    }

    // Honeypot: a filled bot-field means a bot, silently drop.
    const honeypot = form.querySelector<HTMLInputElement>('input[name="bot-field"]');
    if (honeypot && honeypot.value) return;

    const isLocal =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.protocol === "file:";
    if (isLocal) {
      devFallback();
      return;
    }

    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      });
      if (response.ok) {
        showStatus(
          "info",
          "Thank you — your message has been sent. I'll get back to you by email."
        );
        form.reset();
      } else {
        showStatus(
          "error",
          `Your message could not be sent (the server responded with ${response.status}). ` +
          `Please email me directly at ` +
          `<a class="text-accent underline" href="mailto:menganyidamarice@gmail.com">menganyidamarice@gmail.com</a>.`
        );
      }
    } catch {
      showStatus(
        "error",
        `Your message could not be sent. Please email me directly at ` +
        `<a class="text-accent underline" href="mailto:menganyidamarice@gmail.com">menganyidamarice@gmail.com</a>.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
