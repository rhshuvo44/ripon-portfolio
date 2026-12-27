import { Github, Linkedin, Twitter } from "lucide-react";
import { SiFiverr } from "react-icons/si";
import type { ComponentType } from "react";

export const socialIconMap: Record<string, ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  fiverr: SiFiverr,
  twitter: Twitter,
};
