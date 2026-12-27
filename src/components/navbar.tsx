"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { useProfile } from "@/hooks/use-data";
import { useScrolled } from "@/hooks/use-scrolled";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About", href: "/#about", sectionId: "about" },
  { name: "Skills", href: "/#skills", sectionId: "skills" },
  { name: "Experience", href: "/#experience", sectionId: "experience" },
  { name: "Projects", href: "/#projects", sectionId: "projects" },
  { name: "Services", href: "/#services", sectionId: "services" },
  { name: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

const sectionIds = navLinks.map((l) => l.sectionId);

export function Navbar() {
  const { data: profile } = useProfile();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrolled(16);
  const [open, setOpen] = React.useState(false);

  const active = useActiveSection(sectionIds, isHome);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const initials = profile
    ? `${profile.firstName[0]}${profile.lastName[0]}`
    : "RS";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "bg-background/85 backdrop-blur-xl border-b border-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="container-px mx-auto flex h-20 max-w-7xl items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            aria-label={`${profile?.name ?? "Ripon Hossain Shuvo"} home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-xs font-medium tracking-wider text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-[1.04]">
              {initials}
            </span>
            <span className="hidden sm:inline">
              Ripon <span className="text-muted-foreground font-normal">Shuvo</span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-border/70 bg-card/70 p-1 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = isHome && active === link.sectionId;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-accent border border-brand-500/20"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex shrink-0 items-center gap-2.5">
            <ThemeToggle />
            <Button asChild size="sm">
              <Link href="/#contact">
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-px flex h-full flex-col pb-8 pt-24 overflow-y-auto">
              <ul className="divide-y divide-border border-y border-border">
                {navLinks.map((link, i) => {
                  const isActive = isHome && active === link.sectionId;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: 0.03 * i }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-4 text-2xl font-medium tracking-tight transition-colors",
                          isActive
                            ? "text-brand-600 dark:text-brand-400"
                            : "text-foreground hover:text-brand-600 dark:hover:text-brand-400"
                        )}
                      >
                        <span>{link.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-8 flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <Link href="/#contact" onClick={() => setOpen(false)}>
                    Let&apos;s Discuss Your Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
