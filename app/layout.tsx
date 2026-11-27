import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { RootProvider } from "fumadocs-ui/provider/next";
import { getSiteUrl } from "@/lib/site-url";
import {
  SavedStackDrawer,
  SavedStackProvider,
} from "@/components/SavedStackContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    template: "%s | Rdev",
    default: "Rdev — Developer Knowledge Base & Resources",
  },
  description: "Curated tools, UI libraries, APIs, and guides for modern web developers.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Rdev",
    title: "Rdev — All your dev tools in one place",
    description: "Libraries, design inspiration, AI skills, and free public APIs organized cleanly.",
    images: [
      {
        url: "/showcase/rdev-libraries-dark.png",
        width: 1440,
        height: 900,
        alt: "Rdev Developer Knowledge Base",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rdev — All your dev tools in one place",
    description: "Libraries, design inspiration, AI skills, and free public APIs organized cleanly.",
    images: ["/showcase/rdev-libraries-dark.png"],
  },
  icons: {
    icon: [
      {
        url: "/Favicon.png",
        type: "image/png",
      },
      {
        url: "/Favicon.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/favicon-light.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
    ],
    apple: "/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider>
          <SavedStackProvider>
            {children}
            <SavedStackDrawer />
          </SavedStackProvider>
        </RootProvider>
        <Analytics />
      </body>
    </html>
  );
}
