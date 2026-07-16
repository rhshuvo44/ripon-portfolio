export interface QueryParams {
  page: number;
  limit: number;
  sort: string;
  search: string;
  filter: Record<string, string>;
}

export function parseQueryParams(searchParams: URLSearchParams): QueryParams {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));
  const sort = searchParams.get("sort") || "-createdAt";
  const search = searchParams.get("search") || "";

  const filter: Record<string, string> = {};
  for (const [key, value] of searchParams) {
    const match = key.match(/^filter\[(.+)\]$/);
    if (match) filter[match[1]] = value;
  }

  return { page, limit, sort, search, filter };
}
