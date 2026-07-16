import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authService = {
  async createAdmin(data: { email: string; password: string; name: string }) {
    const hashed = await bcrypt.hash(data.password, 12);
    return prisma.user.create({
      data: { ...data, password: hashed },
    });
  },
};
