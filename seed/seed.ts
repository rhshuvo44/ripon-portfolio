import bcrypt from "bcryptjs";
import dns from 'dns';
import { PrismaClient } from "@prisma/client";
import { certifications } from "../src/data/certifications";
import { education } from "../src/data/education";
import { experience } from "../src/data/experience";
import { profile } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { seoSettings } from "../src/data/seo";
import { services } from "../src/data/services";
import { skills } from "../src/data/skills";
import { testimonials } from "../src/data/testimonials";

try {
  dns.setServers([
    '8.8.8.8',
    '1.1.1.1',
    '8.8.4.4',
  ]);
} catch (error) {
  console.warn("Failed to set custom DNS servers, relying on system default:", error);
}

const prisma = new PrismaClient();

async function main() {
  // Profile
  const existingProfile = await prisma.profile.findFirst();
  if (!existingProfile) {
    const { socials, ...profileData } = profile;
    await prisma.profile.create({
      data: { ...profileData, socialLinks: socials } as any,
    });
    console.log("Profile seeded");
  }

  // Skills (unique: name)
  for (let i = 0; i < skills.length; i++) {
    const s = skills[i];
    const { id, ...rest } = s;
    await prisma.skill.upsert({
      where: { name: rest.name },
      update: {},
      create: { ...rest, order: i },
    });
  }
  console.log("Skills seeded");

  // Services (unique: index)
  for (let i = 0; i < services.length; i++) {
    const s = services[i];
    const { id, ...rest } = s;
    await prisma.service.upsert({
      where: { index: rest.index },
      update: {},
      create: { ...rest, order: i },
    });
  }
  console.log("Services seeded");

  // Projects (no unique field — replace all)
  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    for (let i = 0; i < projects.length; i++) {
      const p = projects[i];
      const { id, category, ...rest } = p;
      await prisma.project.create({
        data: { ...rest, category: category as string[], order: i },
      });
    }
    console.log("Projects seeded");
  }

  // Experience (no unique field)
  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    for (let i = 0; i < experience.length; i++) {
      const e = experience[i];
      const { id, ...rest } = e;
      await prisma.experience.create({ data: { ...rest, order: i } });
    }
    console.log("Experience seeded");
  }

  // Education (no unique field)
  const eduCount = await prisma.education.count();
  if (eduCount === 0) {
    for (let i = 0; i < education.length; i++) {
      const e = education[i];
      const { id, ...rest } = e;
      await prisma.education.create({ data: { ...rest, order: i } });
    }
    console.log("Education seeded");
  }

  // Certifications (no unique field)
  const certCount = await prisma.certification.count();
  if (certCount === 0) {
    for (let i = 0; i < certifications.length; i++) {
      const c = certifications[i];
      const { id, ...rest } = c;
      await prisma.certification.create({ data: { ...rest, order: i } });
    }
    console.log("Certifications seeded");
  }

  // Testimonials (no unique field)
  const testCount = await prisma.testimonial.count();
  if (testCount === 0) {
    for (let i = 0; i < testimonials.length; i++) {
      const t = testimonials[i];
      const { id, ...rest } = t;
      await prisma.testimonial.create({ data: { ...rest, order: i } });
    }
  }
  console.log("Testimonials seeded");

  // SEO Settings (unique: page)
  for (const seo of seoSettings) {
    await prisma.sEOSetting.upsert({
      where: { page: seo.page },
      update: {},
      create: seo,
    });
  }
  console.log("SEO settings seeded");

  // Admin (unique: email)
  const existingAdmin = await prisma.user.findUnique({ where: { email: "rhshuvo44@gmail.com" } });
  if (!existingAdmin) {
    const password = await bcrypt.hash("admin123", 12);
    await prisma.user.create({
      data: {
        email: "rhshuvo44@gmail.com",
        password,
        name: "Ripon Hossain Shuvo",
      },
    });
    console.log("Admin seeded (email: rhshuvo44@gmail.com, password: admin123)");
  }

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
