import type { MetadataRoute } from "next";
import { SITE } from "@/lib/rules";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/pack", "/claim-pack", "/my-claim"] }, sitemap: `${SITE}/sitemap.xml` };
}
