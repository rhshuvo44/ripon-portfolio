"use client";

import {
  Gauge,
  GraduationCap,
  Layers,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { useProfile, useEducation } from "@/hooks/use-data";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal, StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { motion } from "framer-motion";

const coreCapabilities = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "REST APIs",
] as const;

const whyWorkWithMe = [
  {
    icon: Layers,
    title: "End-to-End Ownership",
    description:
      "One developer responsible for UI, APIs, database modeling, and deployment — keeping decisions aligned and handoffs minimal.",
  },
  {
    icon: ShieldCheck,
    title: "Clean, Maintainable Code",
    description:
      "Typed TypeScript codebases, modular components, and clear documentation so your team can extend the product with confidence.",
  },
  {
    icon: Gauge,
    title: "Performance & SEO First",
    description:
      "Semantic HTML, responsive layouts, optimized assets, and fast load times treated as baseline requirements rather than afterthoughts.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Straightforward milestones, regular progress updates, and realistic timelines — no surprises or hidden scope changes.",
  },
] as const;

export function About() {
  const { data: profile } = useProfile();
  const { data: education } = useEducation();

  const quickFacts = [
    { label: "Location", value: profile.location },
    { label: "Availability", value: profile.availability },
    { label: "Response Time", value: profile.responseTime },
    { label: "Email", value: profile.email },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 md:py-32"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          label="About"
          title={
            <span id="about-heading">
              Practical engineering built for{" "}
              <span className="accent-text">real business needs</span>.
            </span>
          }
          description="Focused on fast, maintainable full-stack web applications using modern JavaScript, TypeScript, and relational/NoSQL databases."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="space-y-10">
            <Reveal>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                {profile.longBio?.map((paragraph, i) => (
                  <p key={i}>
                    {i === 0 ? (
                      <>
                        I&apos;m{" "}
                        <strong className="font-semibold text-foreground">
                          {profile.name}
                        </strong>
                        {paragraph.replace(/^I'm Ripon Hossain Shuvo/, "")}
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
                  Core Stack
                </h3>
                <ul className="flex flex-wrap gap-2" aria-label="Core capabilities">
                  {coreCapabilities.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs font-medium text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal direction="left">
              <div className="surface-card p-6 sm:p-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-5">
                  At a Glance
                </h3>
                <dl className="divide-y divide-border/70">
                  {quickFacts.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-sm text-muted-foreground">{item.label}</dt>
                      <dd className="text-sm font-medium text-foreground text-right break-all sm:break-normal">
                        {item.label === "Email" ? (
                          <a
                            href={`mailto:${item.value}`}
                            className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.08}>
              <div className="surface-card p-6 sm:p-7">
                <div className="flex items-center gap-2.5 mb-5">
                  <GraduationCap
                    className="h-4 w-4 text-brand-600 dark:text-brand-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                    Education
                  </h3>
                </div>
                {education.length > 0 ? (
                  <div className="space-y-5">
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className="relative pl-5 border-l-2 border-brand-500/30"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400"
                        />
                        <p className="text-sm font-semibold text-foreground leading-snug">
                          {edu.degree}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {edu.institution} · {edu.location}
                        </p>
                        <p className="font-mono text-xs text-brand-600 dark:text-brand-400 mt-1.5">
                          {edu.year}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No education entries listed.
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        <div id="why-work-with-me" className="mt-20 pt-16 border-t border-border">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="section-label mb-3">Why Work With Me</p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
                Built for long-term maintainability, not quick hacks.
              </h3>
            </div>
          </Reveal>

          <StaggerGroup
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.07}
          >
            {whyWorkWithMe.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="surface-card p-6 transition-colors duration-200 hover:border-brand-500/40"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-brand-600 dark:text-brand-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
