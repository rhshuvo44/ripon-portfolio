"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { useProfile } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { GridBackdrop } from "@/components/shared/grid-backdrop";
import { socialIconMap } from "@/lib/social-icons";

const heroTechnologies = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
] as const;

const heroSocialOrder = ["github", "linkedin", "fiverr"] as const;

export function Hero() {
  const { data: profile } = useProfile();

  const heroSocials = heroSocialOrder
    .map((key) => profile.socials.find((s) => s.icon === key))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      <GridBackdrop />

      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-600 dark:text-brand-400">
                {profile.designation}
              </span>
              <span className="hidden sm:inline text-border" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                {profile.availability}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem] text-balance"
            >
              I Build Modern Web Applications That Help Businesses Grow.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button asChild size="lg">
                <Link href="/#contact">
                  Let&apos;s Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/#projects">View My Work</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href={profile.resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>

            <div
              className="mt-9 flex flex-wrap items-center gap-2.5"
              aria-label="Professional profiles"
            >
              {heroSocials.map((social) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[360px] lg:mx-0 lg:ml-auto lg:max-w-[380px]">
            <div className="surface-card overflow-hidden p-3">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
                <Image
                  src={profile.avatarUrl}
                  alt={`Portrait of ${profile.name}, ${profile.designation}`}
                  fill
                  priority
                  fetchPriority="high"
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 90vw, 380px"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-1">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span className="truncate">{profile.location} · Remote</span>
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-accent px-2.5 py-1 font-mono text-[11px] font-medium text-accent-foreground">
                  {profile.responseTime.replace("Typical response ", "Reply ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-7 lg:mt-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Core Technologies
            </p>
            <ul
              className="flex flex-wrap gap-2"
              aria-label="Core technologies"
            >
              {heroTechnologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
