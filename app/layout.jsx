import "./globals.css";

export const metadata = {
  title: "UI Developer Checklist",
  description: "Check your UI changes before opening a pull request.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
