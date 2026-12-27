"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[], enabled = true) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? "");
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    if (!enabled || !idsKey) {
      setActiveSection("");
      return;
    }

    const ids = idsKey.split(",");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [idsKey, enabled]);

  return activeSection;
}
