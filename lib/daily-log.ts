import type { BlogPost } from "./content/schemas.ts";

export type DailyLogEntry = Pick<BlogPost, "slug" | "title" | "summary" | "date" | "tags">;

export type DailyLogDay = {
  date: string;
  entries: DailyLogEntry[];
};

export type DailyLogMonth = {
  key: string;
  year: number;
  month: number;
  label: string;
  firstWeekday: number;
  days: number;
  entries: Map<number, DailyLogEntry[]>;
};

export function toDailyLogEntries(posts: BlogPost[]): DailyLogEntry[] {
  return posts.map(({ slug, title, summary, date, tags }) => ({
    slug,
    title,
    summary,
    date,
    tags,
  }));
}

export function groupDailyLogDays(entries: DailyLogEntry[]): DailyLogDay[] {
  const grouped = new Map<string, DailyLogEntry[]>();
  for (const entry of entries) {
    const day = grouped.get(entry.date) ?? [];
    day.push(entry);
    grouped.set(entry.date, day);
  }
  return [...grouped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, dayEntries]) => ({ date, entries: dayEntries }));
}

export function groupDailyLogMonths(entries: DailyLogEntry[]): DailyLogMonth[] {
  const months = new Map<string, DailyLogMonth>();
  for (const entry of entries) {
    const year = Number(entry.date.slice(0, 4));
    const month = Number(entry.date.slice(5, 7));
    const key = entry.date.slice(0, 7);
    let record = months.get(key);
    if (!record) {
      const first = new Date(Date.UTC(year, month - 1, 1));
      record = {
        key,
        year,
        month,
        label: `${year} 年 ${month} 月`,
        firstWeekday: first.getUTCDay(),
        days: new Date(Date.UTC(year, month, 0)).getUTCDate(),
        entries: new Map(),
      };
      months.set(key, record);
    }
    const day = Number(entry.date.slice(8, 10));
    const dayEntries = record.entries.get(day) ?? [];
    dayEntries.push(entry);
    record.entries.set(day, dayEntries);
  }
  if (months.size > 1) {
    const keys = [...months.keys()].sort();
    const first = keys[0].split("-").map(Number);
    const last = keys.at(-1)!.split("-").map(Number);
    let year = first[0];
    let month = first[1];
    while (year < last[0] || (year === last[0] && month < last[1])) {
      month += 1;
      if (month === 13) {
        year += 1;
        month = 1;
      }
      const key = `${year}-${String(month).padStart(2, "0")}`;
      if (!months.has(key)) {
        const firstDay = new Date(Date.UTC(year, month - 1, 1));
        months.set(key, {
          key,
          year,
          month,
          label: `${year} 年 ${month} 月`,
          firstWeekday: firstDay.getUTCDay(),
          days: new Date(Date.UTC(year, month, 0)).getUTCDate(),
          entries: new Map(),
        });
      }
    }
  }
  return [...months.values()].sort((a, b) => b.key.localeCompare(a.key));
}

export function longestWritingStreak(days: DailyLogDay[]): number {
  let longest = 0;
  let current = 0;
  let previous: string | null = null;
  for (const day of days) {
    if (previous && differenceInDays(previous, day.date) === 1) {
      current += 1;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
    previous = day.date;
  }
  return longest;
}

function differenceInDays(left: string, right: string) {
  const a = Date.UTC(Number(left.slice(0, 4)), Number(left.slice(5, 7)) - 1, Number(left.slice(8, 10)));
  const b = Date.UTC(Number(right.slice(0, 4)), Number(right.slice(5, 7)) - 1, Number(right.slice(8, 10)));
  return Math.round((a - b) / 86_400_000);
}
