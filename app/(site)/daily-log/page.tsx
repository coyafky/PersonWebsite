import type { Metadata } from "next";
import { CollectionList } from "@/components/collection-list";
import { DailyLog } from "@/components/daily-log";
import { getBlogPosts } from "@/modules/blog";
import { groupDailyLogDays, groupDailyLogMonths, toDailyLogEntries, longestWritingStreak } from "@/lib/daily-log";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Daily Log · 写作日历",
  description: "按日历和时间线查看已发布文章，记录写作节奏与持续产出。",
  alternates: { canonical: buildUrl("/daily-log") },
};

export default async function DailyLogPage() {
  const posts = await getBlogPosts();
  const entries = toDailyLogEntries(posts);
  const days = groupDailyLogDays(entries);
  const months = groupDailyLogMonths(entries);
  const streak = longestWritingStreak(days);
  return (
    <div className="page-shell daily-log-page">
      <CollectionList title="Daily Log" eyebrow="DAILY LOG / PUBLISHING RHYTHM" description="把每一次发布放回日期里。这里不是任务清单，而是一份已经发生的写作记录。">
        <div className="daily-log-intro"><p>每两三天写下一篇完整的东西，节奏自然会留下来。点日历里的日期，查看当天发布的文章。</p><span>最长连续写作日：<strong>{streak} 天</strong></span></div>
        <DailyLog months={months} days={days} />
      </CollectionList>
    </div>
  );
}
