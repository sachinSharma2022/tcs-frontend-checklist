import { siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap() {
  return siteUrl ? [{ url: siteUrl }] : [];
}
