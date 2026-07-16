import { prisma } from "@/lib/prisma";
import type { IProfile } from "@/types";

export const profileService = {
  async get() {
    const profile = await prisma.profile.findFirst();
    if (!profile) throw new Error("Profile not found. Seed the database.");
    const { socialLinks, ...rest } = profile;
    return { socials: socialLinks, ...rest };
  },

  async update(data: Partial<IProfile>) {
    const existing = await prisma.profile.findFirst();
    const profile = existing
      ? await prisma.profile.update({ where: { id: existing.id }, data: data as any })
      : await prisma.profile.create({ data: data as any });
    const { socialLinks, ...rest } = profile;
    return { socials: socialLinks, ...rest };
  },
};
