"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { DailyLogDay, DailyLogEntry, DailyLogMonth } from "@/lib/daily-log";

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

function formatDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

function DayEntries({ entries, date }: { entries: DailyLogEntry[]; date: string }) {
  return (
    <section className="daily-log-selection" aria-live="polite">
      <div className="daily-log-selection-heading">
        <div>
          <span className="daily-log-kicker">SELECTED DAY</span>
          <h2>{formatDate(date)}</h2>
        </div>
        <span className="daily-log-count">{entries.length} 篇发布</span>
      </div>
      <div className="daily-log-selected-list">
        {entries.map((entry) => (
          <article key={entry.slug} className="daily-log-selected-card">
            <div>
              <h3><Link href={`/blog/${entry.slug}`}>{entry.title}</Link></h3>
              <p>{entry.summary}</p>
            </div>
            <span aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DailyLog({ months, days }: { months: DailyLogMonth[]; days: DailyLogDay[] }) {
  const latest = days.at(-1);
  const [monthIndex, setMonthIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(latest?.date ?? "");
  const activeMonth = months[monthIndex];
  const selected = useMemo(() => days.find((day) => day.date === selectedDate) ?? latest, [days, latest, selectedDate]);
  const totalPosts = days.reduce((total, day) => total + day.entries.length, 0);
  const busiest = days.reduce((best, day) => day.entries.length > best.entries.length ? day : best, days[0]);

  return (
    <div className="daily-log">
      <section className="daily-log-stats" aria-label="写作节奏统计">
        <div><span>已发布文章</span><strong>{totalPosts}</strong></div>
        <div><span>写作日期</span><strong>{days.length}</strong></div>
        <div><span>最密集的一天</span><strong>{busiest?.entries.length ?? 0}<small> 篇</small></strong></div>
        <div><span>最近一次发布</span><strong>{latest ? formatDate(latest.date) : "—"}</strong></div>
      </section>

      <section className="daily-log-calendar-section" aria-labelledby="daily-calendar-title">
        <div className="daily-log-section-heading">
          <div><span className="daily-log-kicker">PUBLISHING CALENDAR</span><h2 id="daily-calendar-title">每个有内容的日子，都留下一个点</h2></div>
          <p>默认显示最新月份。每个日期里的文章标题都可以直接打开。</p>
        </div>
        {activeMonth ? <article className="daily-log-month" aria-label={activeMonth.label}>
          <div className="daily-log-month-toolbar">
            <button type="button" className="daily-log-month-nav" onClick={() => setMonthIndex((index) => Math.min(index + 1, months.length - 1))} disabled={monthIndex >= months.length - 1} aria-label="查看上一个月">←</button>
            <h3>{activeMonth.label}</h3>
            <button type="button" className="daily-log-month-nav" onClick={() => setMonthIndex((index) => Math.max(index - 1, 0))} disabled={monthIndex === 0} aria-label="查看下一个月">→</button>
          </div>
          <div className="daily-log-month-meta">第 {months.length - monthIndex} / {months.length} 个月 · {Array.from(activeMonth.entries.values()).reduce((total, entries) => total + entries.length, 0)} 篇发布</div>
          <div className="daily-log-weekdays">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div>
          <div className="daily-log-days daily-log-days-calendar">
            {Array.from({ length: activeMonth.firstWeekday }, (_, index) => <span key={`empty-${index}`} aria-hidden="true" />)}
            {Array.from({ length: activeMonth.days }, (_, index) => {
              const day = index + 1;
              const dayEntries = activeMonth.entries.get(day) ?? [];
              const date = `${activeMonth.year}-${String(activeMonth.month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const isSelected = date === selectedDate;
              return <div key={date} className={`daily-log-day-cell${dayEntries.length ? " has-posts" : ""}${isSelected ? " is-selected" : ""}`}>
                <button type="button" className="daily-log-date-button" onClick={() => dayEntries.length && setSelectedDate(date)} disabled={!dayEntries.length} aria-label={`${date}${dayEntries.length ? `，${dayEntries.length} 篇文章` : "，没有文章"}`}>
                  <span>{day}</span>{dayEntries.length > 1 ? <b>{dayEntries.length}</b> : null}
                </button>
                {dayEntries.length > 0 ? <div className="daily-log-day-cards">{dayEntries.map((entry) => <Link key={entry.slug} href={`/blog/${entry.slug}`} className="daily-log-day-card" title={entry.title}>{entry.title}<span aria-hidden="true">↗</span></Link>)}</div> : null}
              </div>;
            })}
          </div>
        </article> : null}
      </section>

      {selected ? <DayEntries entries={selected.entries} date={selected.date} /> : <p className="daily-log-empty">还没有已发布的文章。</p>}

      <section className="daily-log-timeline-section" aria-labelledby="daily-timeline-title">
        <div className="daily-log-section-heading"><div><span className="daily-log-kicker">WRITING RHYTHM</span><h2 id="daily-timeline-title">写作日时间线</h2></div><p>按天聚合，重复发布不会被拆散。</p></div>
        <ol className="daily-log-timeline">
          {[...days].reverse().map((day) => <li key={day.date} className={day.entries.length > 1 ? "is-busy" : undefined}><time dateTime={day.date}>{formatDate(day.date)}</time><div><span>{day.entries.length} 篇文章</span>{day.entries.map((entry) => <Link key={entry.slug} href={`/blog/${entry.slug}`}>{entry.title} <b aria-hidden="true">↗</b></Link>)}</div></li>)}
        </ol>
      </section>
    </div>
  );
}
