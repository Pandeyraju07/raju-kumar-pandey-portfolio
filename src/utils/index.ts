export function formatDateRange(startDate: string, endDate: string): string {
  return `${startDate} – ${endDate}`;
}

export function absoluteUrl(path: string, baseUrl: string): string {
  if (path.startsWith("http")) return path;
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
