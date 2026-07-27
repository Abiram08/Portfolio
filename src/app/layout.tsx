import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

import { LayoutGrid } from "@/components/layout/LayoutGrid";
import { Navbar } from "@/components/nav/Navbar";
import "./globals.css";

const GeistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const GeistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nellai Abiram",
  description:
    "20 · CS undergrad. Figuring my shit out. Frontend, open source, and shipping.",
  openGraph: {
    title: "Nellai Abiram",
    description: "20 · CS undergrad. Figuring my shit out.",
    siteName: "Nellai Abiram",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className={GeistSans.className}>
        <a href="#main-content" className="skip-nav">
          Skip to content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <Navbar />
          <LayoutGrid />

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
