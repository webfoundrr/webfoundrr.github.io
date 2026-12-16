import type { MetadataRoute } from "next";
import { assetUrl, siteConfig } from "@/lib/metadata";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/private/"],
      },
    ],
    sitemap: assetUrl("/sitemap.xml"),
    host: new URL(siteConfig.url).host,
  };
}
