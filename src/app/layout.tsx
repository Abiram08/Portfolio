import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";

import { AppChrome } from "@/components/layout/AppChrome";
import { PixelPet } from "@/components/ui/PixelPet";
import { fetchGitHubMeta } from "@/lib/github";
import "./globals.css";

const DESCRIPTION =
  "Developer building tools where the interface matters as much as what runs underneath. Currently building Lorex and Quota.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.abiram08.dev"),
  title: {
    default: "Nellai Abiram",
    template: "%s — Nellai Abiram",
  },
  description: DESCRIPTION,
  openGraph: {
    title: "Nellai Abiram",
    description: DESCRIPTION,
    siteName: "Nellai Abiram",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nellai Abiram",
    description: DESCRIPTION,
    creator: "@abiram028",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const meta = await fetchGitHubMeta("Abiram08");
  const repoStars = meta.stars["portfolio"] ?? null;

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.simpleicons.org" crossOrigin="" />
        <link rel="dns-prefetch" href="https://github.com" />
      </head>
      <body className={GeistSans.className}>
        <a href="#main-content" className="skip-nav">
          Skip to content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <AppChrome repoStars={repoStars}>{children}</AppChrome>
          <PixelPet />
        </ThemeProvider>
      </body>
    </html>
  );
}
