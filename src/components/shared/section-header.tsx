import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-14 md:mb-20",
        align === "center" && "text-center flex flex-col items-center",
        className
      )}
    >
      <Reveal direction="up">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-brand-600 dark:text-brand-400">
            {index}
          </span>
          <span className="h-px w-8 bg-brand-500/50" />
          <span className="section-label">{label}</span>
        </div>
      </Reveal>
      <Reveal direction="up" delay={0.06}>
        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.025em] text-balance max-w-2xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="up" delay={0.12}>
          <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
