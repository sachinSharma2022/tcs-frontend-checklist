import { sitemapUrl } from "./seo";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(sitemapUrl && { sitemap: sitemapUrl }),
  };
}
