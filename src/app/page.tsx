import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Testimonials } from "@/components/sections/testimonials";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  let url = "http://ripon.dev.cv/";

  try {
    const [seoDoc, siteConfigDoc] = await Promise.all([
      prisma.sEOSetting.findFirst({ where: { page: "home" } }),
      prisma.siteSetting.findUnique({ where: { key: "site_config" } }),
    ]);

    const siteConfig = siteConfigDoc?.value as Record<string, any> | null;
    if (siteConfig?.url) url = siteConfig.url;

    if (seoDoc) {
      return {
        title: seoDoc.title,
        description: seoDoc.description,
        keywords: seoDoc.keywords || [],
        alternates: { canonical: url },
        openGraph: {
          title: seoDoc.title,
          description: seoDoc.description,
          url,
          images: seoDoc.ogImage
            ? [{ url: seoDoc.ogImage, width: 1200, height: 630 }]
            : undefined,
        },
        twitter: {
          title: seoDoc.title,
          description: seoDoc.description,
          images: seoDoc.ogImage
            ? [seoDoc.ogImage]
            : undefined,
        },
      };
    }
  } catch {
    // DB offline — no per-page overrides
  }

  return {
    alternates: { canonical: url },
  };
}

export default async function Home() {
  let personData = {
    name: "Ripon Hossain Shuvo",
    jobTitle: "Full Stack Developer",
    url: "http://ripon.dev.cv/",
    email: "rhshuvo44@gmail.com",
    image: "/ripon.jpg",
    sameAs: [
      "https://github.com/rhshuvo44",
      "https://linkedin.com/in/rhshuvo44",
    ],
  };

  let websiteData = {
    name: "Ripon Hossain Shuvo",
    url: "http://ripon.dev.cv/",
    description: "Full Stack Developer",
  };

  try {
    const [profile, siteConfigDoc] = await Promise.all([
      prisma.profile.findFirst(),
      prisma.siteSetting.findUnique({ where: { key: "site_config" } }),
    ]);

    const siteConfig = siteConfigDoc?.value as Record<string, any> | null;

    if (profile) {
      personData = {
        name: profile.name || personData.name,
        jobTitle: profile.designation || personData.jobTitle,
        url: siteConfig?.url || personData.url,
        email: profile.email || personData.email,
        image: profile.avatarUrl || personData.image,
        sameAs: (profile.socialLinks || []).map((s: any) => s.url),
      };
    }

    if (siteConfig) {
      websiteData = {
        name: siteConfig.name || websiteData.name,
        url: siteConfig.url || websiteData.url,
        description: siteConfig.description || websiteData.description,
      };
    }
  } catch {
    // DB offline — use defaults
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            ...personData,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            ...websiteData,
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: `${websiteData.url}/search?q={search_term_string}`,
              },
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
