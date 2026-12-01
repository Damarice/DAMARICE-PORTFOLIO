/**
 * Portfolio data and build integrity tests.
 *
 * Tests (a)–(d) check source data files directly.
 * Tests (e)–(f) check the built dist/index.html — run `npm run build` first.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { featuredProjects, clientProjects } from "../data/projects";
import { experienceEntries } from "../data/experience";

const allProjects = [...featuredProjects, ...clientProjects];

// (a) No project has an empty name, description, or tech array
describe("projects data", () => {
  it("every project has a non-empty name", () => {
    for (const p of allProjects) {
      expect(p.name.trim(), `empty name in project: ${JSON.stringify(p)}`).not.toBe("");
    }
  });

  it("every project has a non-empty description", () => {
    for (const p of allProjects) {
      expect(p.description.trim(), `empty description in: ${p.name}`).not.toBe("");
    }
  });

  it("every project has at least one technology listed", () => {
    for (const p of allProjects) {
      expect(p.tech.length, `no tech in: ${p.name}`).toBeGreaterThan(0);
    }
  });
});

// (b) Every live URL in projects starts with https
describe("project URLs", () => {
  it("all project liveUrls start with https", () => {
    for (const p of allProjects) {
      expect(p.liveUrl, `non-https liveUrl in: ${p.name}`).toMatch(/^https:\/\//);
    }
  });
});

// (c) Experience data — no entry has empty title/company
describe("experience data", () => {
  it("every experience entry has a non-empty role", () => {
    for (const e of experienceEntries) {
      expect(e.role.trim(), `empty role in entry`).not.toBe("");
    }
  });

  it("every experience entry has a non-empty org", () => {
    for (const e of experienceEntries) {
      expect(e.org.trim(), `empty org in entry`).not.toBe("");
    }
  });
});

// (d) Skills section — at least 6 categories present in source HTML
describe("skills categories in source HTML", () => {
  it("index.html contains at least 6 skill-group elements", () => {
    const html = readFileSync(resolve("index.html"), "utf8");
    const matches = html.match(/class="skill-group/g) ?? [];
    expect(matches.length, `found ${matches.length} skill-groups`).toBeGreaterThanOrEqual(6);
  });
});

// (e) Built index.html contains the mailto address
describe("built index.html — contact", () => {
  it("contains mailto:menganyidamarice@gmail.com", () => {
    const distPath = resolve("dist/index.html");
    const html = readFileSync(distPath, "utf8");
    expect(html).toContain("mailto:menganyidamarice@gmail.com");
  });

  // (f) Built index.html has no data-netlify attribute (form removed)
  it("does not contain data-netlify", () => {
    const distPath = resolve("dist/index.html");
    const html = readFileSync(distPath, "utf8");
    expect(html).not.toContain("data-netlify");
  });
});
