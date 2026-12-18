import "./globals.css";
import { description, shareImage, siteName, siteUrl, title } from "./seo";

export const metadata = {
  title,
  description,
  ...(siteUrl && { alternates: { canonical: siteUrl } }),
  openGraph: {
    type: "website",
    title,
    description,
    siteName,
    ...(siteUrl && { url: siteUrl, images: [shareImage] }),
  },
  twitter: {
    card: shareImage ? "summary_large_image" : "summary",
    title,
    description,
    ...(shareImage && { images: [shareImage] }),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
