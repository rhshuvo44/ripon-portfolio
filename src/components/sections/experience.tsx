"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { useExperience } from "@/hooks/use-data";
import { SectionHeader } from "@/components/shared/section-header";

export function Experience() {
  const { data: experience } = useExperience();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 md:py-32"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          label="Experience"
          title={
            <span id="experience-heading">
              Where I&apos;ve <span className="accent-text">worked</span>.
            </span>
          }
          description="Professional experience building and maintaining production full-stack web applications."
        />

        {(experience ?? []).length === 0 ? (
          <p className="py-12 text-center font-mono text-sm text-muted-foreground">
            No experience entries listed yet.
          </p>
        ) : (
          <div className="relative max-w-4xl">
            <div
              aria-hidden="true"
              className="absolute left-[11px] top-3 bottom-3 w-px bg-border"
            />

            <div className="space-y-10">
              {(experience ?? []).map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="relative pl-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-brand-500/40 bg-background"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                  </span>

                  <div className="surface-card p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs font-medium text-brand-600 dark:text-brand-400">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <Briefcase className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                      <span className="rounded-md border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                        {item.type}
                      </span>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {(item.responsibilities ?? []).map((responsibility, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600 dark:bg-brand-400"
                          />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {(item.technologies ?? []).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-muted px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
