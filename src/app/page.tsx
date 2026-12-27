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
import { profile } from "@/data/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ripon Hossain Shuvo — Full Stack Developer",
  description:
    "Full Stack Developer crafting high-performance APIs, resilient architectures, and pixel-perfect interfaces — from database to deployment.",
  keywords: [
    "full stack developer",
    "web developer",
    "react",
    "next.js",
    "typescript",
    "node.js",
    "portfolio",
    "ripon hossain shuvo",
  ],
  alternates: { canonical: "http://ripon.dev.cv/" },
  openGraph: {
    title: "Ripon Hossain Shuvo — Full Stack Developer",
    description:
      "Full Stack Developer crafting high-performance APIs, resilient architectures, and pixel-perfect interfaces — from database to deployment.",
    url: "http://ripon.dev.cv/",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    title: "Ripon Hossain Shuvo — Full Stack Developer",
    description:
      "Full Stack Developer crafting high-performance APIs, resilient architectures, and pixel-perfect interfaces — from database to deployment.",
    images: ["/og-image.png"],
  },
};

const socialUrls = profile.socials?.map((s) => s.url) ?? [];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.designation,
            url: "http://ripon.dev.cv/",
            email: profile.email,
            image: profile.avatarUrl,
            sameAs: socialUrls,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: profile.name,
            url: "http://ripon.dev.cv/",
            description: profile.designation,
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: "http://ripon.dev.cv/search?q={search_term_string}",
              },
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <div id="top" />
      <Navbar />
      <main id="main-content">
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
