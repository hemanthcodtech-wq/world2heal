import type { MetadataRoute } from "next";
import { LOCALES } from "@/data/site";
import { TREATMENTS } from "@/data/treatments";

export const dynamic = "force-static";

const BASE_URL = "https://world2heal.com";

const STATIC_PATHS = [
  "",
  "about",
  "treatments",
  "hospitals",
  "doctors",
  "services",
  "how-it-works",
  "why-india",
  "faq",
  "contact",
  "partner",
  "legal/privacy-policy",
  "legal/patient-consent",
  "legal/terms",
  "legal/medical-disclaimer",
  "legal/emergency-disclaimer",
  "legal/cookie-policy",
  "legal/complaints",
  "legal/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date();

  for (const locale of LOCALES) {
    for (const path of STATIC_PATHS) {
      const suffix = path ? `${path}/` : "";
      entries.push({
        url: `${BASE_URL}/${locale}/${suffix}`,
        lastModified,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            pt: `${BASE_URL}/pt/${suffix}`,
            en: `${BASE_URL}/en/${suffix}`,
          },
        },
      });
    }

    for (const t of TREATMENTS) {
      entries.push({
        url: `${BASE_URL}/${locale}/treatments/${t.slug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            pt: `${BASE_URL}/pt/treatments/${t.slug}/`,
            en: `${BASE_URL}/en/treatments/${t.slug}/`,
          },
        },
      });
    }
  }

  return entries;
}
