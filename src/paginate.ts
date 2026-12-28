/** The items of a 1-based page. */
export function paginate<T>(items: T[], page: number, size: number): T[] {
  const start = (page - 1) * size;
  const end = Math.min(start + size, items.length - 1);
  return items.slice(start, end);
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size));
}
