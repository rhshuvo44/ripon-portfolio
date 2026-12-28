"use client";

import { Skill } from "@/types";
import { skillIconMap } from "@/lib/skill-icons";

export function SkillCard({ skill }: { skill: Skill }) {
  const Icon = skillIconMap[skill.icon];

  return (
    <article className="surface-card group flex h-full flex-col p-6 transition-colors duration-200 hover:border-brand-500/40">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-brand-600 dark:text-brand-400">
            {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
          </div>
          <h3 className="text-base font-semibold tracking-tight text-foreground">
            {skill.name}
          </h3>
        </div>
        <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {skill.category === "DevOps & Tools" ? "Tools" : skill.category}
        </span>
      </div>
      {skill.summary && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {skill.summary}
        </p>
      )}
    </article>
  );
}
