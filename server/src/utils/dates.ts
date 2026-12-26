export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function startOfDay(date: Date = new Date()): Date {
  const copy = new Date(date.getTime());
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function endOfDay(date: Date = new Date()): Date {
  const copy = new Date(date.getTime());
  copy.setHours(23, 59, 59, 999);
  return copy;
}

export function diffDaysFromKey(olderKey: string, newerKey: string): number {
  const older = new Date(`${olderKey}T00:00:00`);
  const newer = new Date(`${newerKey}T00:00:00`);
  const ms = newer.getTime() - older.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
