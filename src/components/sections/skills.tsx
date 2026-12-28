"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useSkills, useSkillCategories } from "@/hooks/use-data";
import { SectionHeader } from "@/components/shared/section-header";
import { SkillCard } from "@/components/shared/skill-card";
import { cn } from "@/lib/utils";

export function Skills() {
  const { data: skills } = useSkills();
  const { data: apiCategories } = useSkillCategories();

  const [active, setActive] = React.useState<string>("All");

  const skillCategories = apiCategories ?? [];
  const categories = ["All", ...skillCategories];

  const filtered =
    active === "All"
      ? (skills ?? [])
      : (skills ?? []).filter((s) => s.category === active);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 md:py-32 bg-muted/40 border-y border-border/60"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          label="Technical Skills"
          title={
            <span id="skills-heading">
              Technologies I use to <span className="accent-text">ship production apps</span>.
            </span>
          }
          description="Grouped by layer so you can quickly verify fit across frontend interfaces, backend APIs, databases, and delivery workflows."
        />

        {categories.length > 1 && (
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter skills by category"
          >
            {categories.map((cat) => {
              const isSelected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-lg bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="py-12 text-center font-mono text-sm text-muted-foreground">
            No skills found in this category.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
