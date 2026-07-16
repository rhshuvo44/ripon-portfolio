import { ThemeProvider } from "@/components/theme-provider";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600-italic.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  let name = "Ripon Hossain Shuvo";
  let shortName = "Ripon Hossain Shuvo";
  let description = "Full Stack Developer Portfolio";
  let url = "http://ripon.dev.cv/";
  let ogImage = "/og-image.png";
  let keywords: string[] = [];

  try {
    const siteConfigDoc = await prisma.siteSetting.findUnique({
      where: { key: "site_config" },
    });
    const siteConfig = siteConfigDoc?.value as Record<string, any> | null;
    if (siteConfig) {
      name = siteConfig.name ?? name;
      shortName = siteConfig.shortName ?? shortName;
      description = siteConfig.description ?? description;
      url = siteConfig.url ?? url;
      ogImage = siteConfig.ogImage ?? ogImage;
      keywords = (siteConfig.keywords as string[]) ?? keywords;
    }
  } catch {
    // DB offline — use defaults
  }

  return {
    metadataBase: new URL(url),
    title: {
      default: name,
      template: `%s | ${shortName}`,
    },
    description,
    keywords,
    authors: [{ name: shortName }],
    creator: shortName,
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: name,
      description,
      siteName: shortName,
      images: [{ url: ogImage, width: 1200, height: 630, alt: name }],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/favicon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
