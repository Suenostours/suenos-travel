import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import app from "./boot";
import { landingPages } from "../src/lib/seo-landing-content";

vi.mock("./queries/connection", () => ({ getDb: () => { throw new Error("No real DB in this test"); } }));
vi.mock("fs", async (original) => {
  const actual = await original<typeof import("fs")>();
  return { ...actual, default: { ...actual, readFileSync: (file: string) => {
    if (file.endsWith("index.html")) return '<!doctype html><html lang="en"><head></head><body><div id="root"></div></body></html>';
    return actual.readFileSync(file);
  } } };
});

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});
afterEach(() => vi.restoreAllMocks());

async function fetchHtml(path: string) {
  const response = await app.request(`https://www.morocco-incoming.com${path}`);
  return { status: response.status, html: await response.text() };
}

function jsonLdById(html: string, id: string) {
  const matches = [...html.matchAll(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`, "g"))];
  return matches.map((match) => JSON.parse(match[1]));
}

function decodeEntities(value: string) {
  return value.replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&");
}

describe("English landing-page JSON-LD in the initial HTML", () => {
  for (const page of Object.values(landingPages)) {
    it(`serves one FAQPage and one Service block for ${page.path}`, async () => {
      const { status, html } = await fetchHtml(page.path);
      expect(status).toBe(200);

      const [faq, ...extraFaq] = jsonLdById(html, "landing-faq-schema");
      const [service, ...extraService] = jsonLdById(html, "landing-service-schema");
      expect(extraFaq).toEqual([]);
      expect(extraService).toEqual([]);

      expect(faq["@type"]).toBe("FAQPage");
      expect(faq.inLanguage).toBe("en");
      expect(faq["@id"]).toBe(`https://www.morocco-incoming.com${page.path}#faq`);
      expect(service["@type"]).toBe("Service");
      expect(service.url).toBe(`https://www.morocco-incoming.com${page.path}`);
      expect(service.provider["@id"]).toBe("https://www.morocco-incoming.com/#travel-agency");

      // The markup must describe questions that are visible in the same server-rendered page.
      const visibleText = decodeEntities(html);
      expect(faq.mainEntity).toHaveLength(page.faq.length);
      for (const question of faq.mainEntity) {
        expect(visibleText).toContain(`>${question.name}</h3>`);
      }
    });
  }

  it("keeps the reviewed French schemas on French landing pages", async () => {
    const { html } = await fetchHtml("/fr/incoming-agency-morocco");
    const [faq] = jsonLdById(html, "landing-faq-schema");
    expect(faq.inLanguage).toBe("fr");
    expect(jsonLdById(html, "landing-faq-schema")).toHaveLength(1);
  });

  it("does not add landing schemas to pages that are not landing pages", async () => {
    for (const path of ["/about", "/services", "/blog/what-does-a-dmc-in-morocco-do-for-travel-agencies"]) {
      const { html } = await fetchHtml(path);
      expect(jsonLdById(html, "landing-service-schema")).toEqual([]);
      expect(jsonLdById(html, "landing-faq-schema")).toEqual([]);
    }
  });

  it("does not add landing schemas to a missing page", async () => {
    const { status, html } = await fetchHtml("/dmc-morocco-missing");
    expect(status).toBe(404);
    expect(html).not.toContain("landing-faq-schema");
  });
});
