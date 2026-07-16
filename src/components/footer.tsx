"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { useProfile, useSiteSettings } from "@/hooks/use-data";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
};

const defaultNavLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const { data: profile } = useProfile();
  const { data: settings } = useSiteSettings(["nav_links", "footer_credit"]);

  const navLinks = (settings?.nav_links as typeof defaultNavLinks) ?? defaultNavLinks;
  const footerCredit = (settings?.footer_credit as string) ?? "Powered by Ripon Hossain Shuvo";

  return (
    <footer className="relative border-t border-border pt-16 pb-8">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div className="lg:col-span-2">
            <Link href="#home" className="font-display text-xl tracking-tight flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-500 text-ink-950 font-mono text-sm font-bold">
                {profile ? `${profile.firstName[0]}${profile.lastName[0]}` : "RS"}
              </span>
              {profile ? `${profile.firstName} ${profile.lastName}` : "Ripon Hossain Shuvo"}
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {profile?.designation ?? "Full Stack Developer"} building scalable systems for tomorrow&apos;s digital infrastructure.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-5">Navigation</h3>
            <ul className="space-y-3">
              {navLinks.slice(1).map((link: { name: string; href: string }) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-signal-500 transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-5">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${profile?.email ?? ""}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-signal-500 transition-colors">
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              </li>
              {profile?.socials?.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.name}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-signal-500 transition-colors">
                      {Icon && <Icon className="h-3.5 w-3.5" />} {social.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground font-mono">&copy; {new Date().getFullYear()} {profile?.name ?? "Portfolio"}. All rights reserved.</p>
          <p className="text-xs text-muted-foreground font-mono">{footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
