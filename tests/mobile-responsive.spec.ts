import { test, expect } from "@playwright/test";

const ROUTES = [
  "/pt/",
  "/en/",
  "/en/about/",
  "/en/treatments/",
  "/en/treatments/nephrology/",
  "/en/services/",
  "/en/how-it-works/",
  "/en/hospitals/",
  "/en/doctors/",
  "/en/contact/",
];

test.describe("Mobile Responsiveness Audit (390x844)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of ROUTES) {
    test(`no horizontal overflow or broken images on ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));

      await page.goto(`http://localhost:4173${route}`, { waitUntil: "networkidle" });

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `Horizontal overflow detected on ${route}`).toBe(false);

      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
      expect(errors, `Page errors on ${route}`).toEqual([]);
    });
  }
});
