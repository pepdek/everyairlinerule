import type { MetadataRoute } from "next";
import { SITE, clocks, hrefFor, personas, rules, topics } from "@/lib/rules";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/all", "/a-to-z", "/check", "/agent", "/license", "/how-we-list", "/sources", "/disclaimer",
    ...topics.map(([s]) => `/topics/${s}`), ...clocks.map(([s]) => `/when/${s}`), ...personas.map((p) => `/for/${p.slug}`)];
  return [...pages.map((p) => ({ url: SITE + p })), ...rules.map((r) => ({ url: SITE + hrefFor(r), lastModified: r.lastVerified }))];
}
