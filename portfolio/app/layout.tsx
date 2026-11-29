import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

const description =
  "Odulapalli Hitesh is a software engineer in Bengaluru building GenAI products: data connectors, FastAPI microservices and LLM agents.";

export const metadata: Metadata = {
  metadataBase: new URL("https://odulapalli1414.github.io"),
  title: "Odulapalli Hitesh · Software Engineer, GenAI",
  description,
  openGraph: {
    title: "Odulapalli Hitesh · Software Engineer, GenAI",
    description,
    url: "https://odulapalli1414.github.io",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1433",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
