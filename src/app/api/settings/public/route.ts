import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok } from "@/lib/api-utils";
import { handleError } from "@/lib/error-handler";

export async function GET(request: NextRequest) {
  try {
    const keysParam = request.nextUrl.searchParams.get("keys");
    const keys = keysParam ? keysParam.split(",").map(k => k.trim()) : [];

    if (keys.length === 0) {
      const all = await prisma.siteSetting.findMany();
      const result: Record<string, unknown> = {};
      for (const item of all) {
        result[item.key] = item.value;
      }
      return ok(result);
    }

    const settings = await prisma.siteSetting.findMany({
      where: { key: { in: keys } },
    });
    const result: Record<string, unknown> = {};
    for (const item of settings) {
      result[item.key] = item.value;
    }
    for (const key of keys) {
      if (!(key in result)) result[key] = null;
    }

    return ok(result);
  } catch (e) {
    return handleError(e);
  }
}
