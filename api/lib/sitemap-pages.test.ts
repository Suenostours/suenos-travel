import { describe, expect, it } from "vitest";
import { getSeoMeta } from "../../src/lib/seo-meta";
import { getStaticSitemapAlternates } from "./sitemap-locales";
import {
  DESTINATION_CONTENT_LAST_MODIFIED,
  DMC_CONTENT_LAST_MODIFIED,
  getStaticBlogLastModified,
  PRIORITY_SEO_LAST_MODIFIED,
  QUOTE_CONTENT_LAST_MODIFIED,
  SITE_CONTENT_LAST_MODIFIED,
  STATIC_BLOG_PAGES,
  STATIC_DESTINATION_PAGES,
  STATIC_SITEMAP_PAGES,
} from "./sitemap-pages";

describe("STATIC_SITEMAP_PAGES", () => {
  it("includes every targeted B2B landing page once", () => {
    const paths = STATIC_SITEMAP_PAGES.map((page) => page.path);
    const targetPaths = [
      "/dmc-morocco",
      "/incoming-agency-morocco",
      "/circuits",
      "/morocco-group-tours",
      "/morocco-tours-for-travel-agencies",
      "/mice-morocco",
    ];

    for (const path of targetPaths) {
      expect(paths.filter((item) => item === path)).toHaveLength(1);
    }
  });

  it("uses unique, slash-normalized paths", () => {
    const paths = STATIC_SITEMAP_PAGES.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.filter((path) => path !== "/" && path.endsWith("/"))).toEqual([]);
  });

  it("marks the freshly optimized SEO pages with their real update date", () => {
    const priorityPaths = ["/blog", "/mice-morocco"];

    for (const path of priorityPaths) {
      expect(STATIC_SITEMAP_PAGES.find((page) => page.path === path)?.lastmod).toBe(PRIORITY_SEO_LAST_MODIFIED);
    }
  });

  it("dates /dmc-morocco from its latest content change, not the September refresh", () => {
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/dmc-morocco")?.lastmod).toBe(DMC_CONTENT_LAST_MODIFIED);
    expect(DMC_CONTENT_LAST_MODIFIED > PRIORITY_SEO_LAST_MODIFIED).toBe(true);
  });

  it("dates the group planning refresh without changing unrelated landing pages", () => {
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/morocco-group-tours")?.lastmod).toBe("2026-10-11");
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/incoming-agency-morocco")?.lastmod).toBe(SITE_CONTENT_LAST_MODIFIED);
  });

  it("dates both localized quote URLs from the verified quote-page refresh only", () => {
    const quote = STATIC_SITEMAP_PAGES.find((page) => page.path === "/quote");

    expect(quote?.lastmod).toBe(QUOTE_CONTENT_LAST_MODIFIED);
    expect(QUOTE_CONTENT_LAST_MODIFIED).toBe("2026-10-11");
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/contact")?.lastmod).toBe(SITE_CONTENT_LAST_MODIFIED);
  });

  it("keeps the current 58-route sitemap inventory unique", () => {
    const staticPaths = STATIC_SITEMAP_PAGES.flatMap((page) => {
      const alternates = getStaticSitemapAlternates(page.path);
      return alternates ? [page.path, new URL(alternates.fr).pathname] : [page.path];
    });
    const blogPaths = STATIC_BLOG_PAGES.map((slug) => `/blog/${slug}`);
    const destinationPaths = STATIC_DESTINATION_PAGES.map((page) => page.path);
    const tourSlugs = [
      "imperial-cities-morocco",
      "sahara-desert-experience",
      "marrakech-atlas-mountains",
      "morocco-luxury-escape",
      "morocco-honeymoon-tour",
      "grand-morocco-tour",
      "north-morocco-tour",
      "morocco-highlights-8-days",
      "agadir-south-morocco-discovery",
    ];
    const tourPaths = tourSlugs.flatMap((slug) => [
      `/circuits/${slug}`,
      `/fr/circuits/${slug}`,
    ]);
    const paths = [...staticPaths, ...blogPaths, ...destinationPaths, ...tourPaths];

    expect(paths).toHaveLength(58);
    expect(new Set(paths).size).toBe(58);
    expect(paths).toContain("/quote");
    expect(paths).toContain("/fr/quote");
  });

  it("includes every editorial article once", () => {
    expect(STATIC_BLOG_PAGES).toHaveLength(7);
    expect(new Set(STATIC_BLOG_PAGES).size).toBe(STATIC_BLOG_PAGES.length);
  });

  it("publishes every static destination with its verified content date", () => {
    const paths = STATIC_DESTINATION_PAGES.map((destination) => destination.path);

    expect(paths).toHaveLength(10);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/destinations/fes");
    expect(paths).toContain("/destinations/merzouga");
    expect(STATIC_DESTINATION_PAGES.filter((page) => page.path !== "/destinations/fes").every((page) => page.lastmod === DESTINATION_CONTENT_LAST_MODIFIED)).toBe(true);
    expect(STATIC_DESTINATION_PAGES.find((page) => page.path === "/destinations/fes")?.lastmod).toBe("2026-10-11");
    expect(DESTINATION_CONTENT_LAST_MODIFIED).toBe("2026-10-03");
  });

  it("marks the refreshed DMC selection guide with its real update date", () => {
    expect(getStaticBlogLastModified("what-does-a-dmc-in-morocco-do-for-travel-agencies")).toBe(PRIORITY_SEO_LAST_MODIFIED);
    expect(getStaticBlogLastModified("morocco-travel-guide-2026")).toBe(SITE_CONTENT_LAST_MODIFIED);
  });

  it("updates only the refreshed B2B article and landing page dates", () => {
    const slug = "morocco-tours-for-travel-agencies-b2b-programs";
    expect(getStaticBlogLastModified(slug)).toBe("2026-10-11");
    expect(getStaticBlogLastModified(slug)).toBe(getSeoMeta(`/blog/${slug}`).dateModified);
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/morocco-tours-for-travel-agencies")?.lastmod).toBe("2026-10-11");
    expect(getStaticBlogLastModified("how-to-choose-a-morocco-incoming-agency")).toBe(SITE_CONTENT_LAST_MODIFIED);
    expect(STATIC_SITEMAP_PAGES.find((page) => page.path === "/dmc-morocco")?.lastmod).toBe(DMC_CONTENT_LAST_MODIFIED);
  });
});
