import { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors";

export interface PaginatedResult<T = any> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginateParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  filter?: Record<string, string>;
}

type PrismaModelKeys = {
  [K in keyof PrismaClient]: PrismaClient[K] extends {
    findMany: Function;
    findUnique: Function;
    count: Function;
    create: Function;
    update: Function;
    delete: Function;
  }
    ? K
    : never;
}[keyof PrismaClient];

type PrismaDelegate = {
  findMany: (args: any) => Promise<any[]>;
  findUnique: (args: any) => Promise<any>;
  count: (args?: any) => Promise<number>;
  create: (args: any) => Promise<any>;
  update: (args: any) => Promise<any>;
  delete: (args: any) => Promise<any>;
  findFirst: (args: any) => Promise<any>;
};

function isDelegate(
  value: unknown
): value is PrismaDelegate {
  return (
    typeof value === "object" &&
    value !== null &&
    "findMany" in value &&
    "findUnique" in value
  );
}

export class BaseService {
  protected model: PrismaDelegate;

  constructor(modelKey: string) {
    const delegate = (prisma as any)[modelKey];
    if (!isDelegate(delegate)) {
      throw new Error(`Invalid Prisma model key: ${modelKey}`);
    }
    this.model = delegate;
  }

  async findAll(query: Record<string, any> = {}, options: { sort?: Record<string, string>; limit?: number; skip?: number } = {}): Promise<any[]> {
    return this.model.findMany({
      where: query,
      orderBy: options.sort,
      take: options.limit,
      skip: options.skip,
    });
  }

  async findAllPaginated(params: PaginateParams = {}): Promise<PaginatedResult> {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(100, Math.max(1, params.limit || 10));
    const skip = (page - 1) * limit;

    const orderBy = this.parseSort(params.sort || "-createdAt");
    const where: Record<string, any> = {};

    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: "insensitive" } },
        { description: { contains: params.search, mode: "insensitive" } },
        { name: { contains: params.search, mode: "insensitive" } },
        { content: { contains: params.search, mode: "insensitive" } },
        { excerpt: { contains: params.search, mode: "insensitive" } },
      ];
    }

    if (params.filter) {
      for (const [key, value] of Object.entries(params.filter)) {
        if (value === "true") where[key] = true;
        else if (value === "false") where[key] = false;
        else where[key] = value;
      }
    }

    const [data, total] = await Promise.all([
      this.model.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      this.model.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string): Promise<any> {
    const doc = await this.model.findUnique({ where: { id } });
    if (!doc) throw new NotFoundError();
    return doc;
  }

  async create(data: Record<string, unknown>): Promise<any> {
    return this.model.create({ data });
  }

  async update(id: string, data: Record<string, unknown>): Promise<any> {
    try {
      return await this.model.update({ where: { id }, data });
    } catch {
      throw new NotFoundError();
    }
  }

  async remove(id: string): Promise<any> {
    try {
      return await this.model.delete({ where: { id } });
    } catch {
      throw new NotFoundError();
    }
  }

  private parseSort(sort: string): Record<string, string> {
    const result: Record<string, string> = {};
    const fields = sort.split(",");
    for (const field of fields) {
      if (field.startsWith("-")) {
        result[field.slice(1)] = "desc";
      } else {
        result[field] = "asc";
      }
    }
    return result;
  }
}
