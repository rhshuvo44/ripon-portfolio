"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import { useProfile } from "@/hooks/use-data";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
};

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Services", href: "/#services" },
  { name: "Contact", href: "/#contact" },
] as const;

const serviceLinks = [
  "Full Stack Next.js Development",
  "E-commerce Development",
  "Business Website Development",
  "Website Fixing & Optimization",
] as const;

export function Footer() {
  const { data: profile } = useProfile();
  const initials = profile
    ? `${profile.firstName[0]}${profile.lastName[0]}`
    : "RS";

  return (
    <footer className="relative border-t border-border bg-card/40 pt-16 pb-10">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 pb-14">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-xs font-medium tracking-wider text-primary-foreground">
                {initials}
              </span>
              <span>{profile?.name ?? "Ripon Hossain Shuvo"}</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-5">
              Full Stack Next.js Developer helping startups, agencies, and businesses build fast, scalable web applications, e-commerce platforms, and custom websites.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{profile?.availability ?? "Available for Projects"}</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5">
              {profile?.email && (
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>Email</span>
                  </a>
                </li>
              )}
              {profile?.socials?.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" />}
                      <span>{social.name}</span>
                    </a>
                  </li>
                );
              })}
              {profile?.location && (
                <li className="flex items-center gap-2 pt-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{profile.location}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {profile?.name ?? "Ripon Hossain Shuvo"}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
