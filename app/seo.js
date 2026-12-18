export const siteName = "UI Developer Checklist";
export const title = "Frontend UI Developer Checklist | Accessibility & QA";
export const description =
  "Review responsive layouts, forms, accessibility, performance, browser compatibility, and AEM UI before opening a pull request. Export your review as a CSV.";

const configuredUrl = process.env.SITE_URL?.trim();
const url = configuredUrl ? new URL(configuredUrl) : undefined;

if (url && (
  !["http:", "https:"].includes(url.protocol) ||
  url.username || url.password || url.pathname !== "/" || url.search || url.hash
)) {
  throw new Error("SITE_URL must be an HTTP or HTTPS origin, such as https://checklist.example.com.");
}

export const siteUrl = url ? new URL(url.origin).href : undefined;
export const sitemapUrl = siteUrl && new URL("sitemap.xml", siteUrl).href;
export const shareImage = siteUrl && {
  url: new URL("share-card.png", siteUrl).href,
  width: 1200,
  height: 630,
  alt: "UI Developer Checklist for accessibility, responsive layouts, and frontend QA",
};
