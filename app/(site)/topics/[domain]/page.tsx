import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOMAINS, DOMAIN_SLUGS } from "@/config/content-domains";
import { getDomainSummary } from "@/lib/content/domains";
import { buildUrl } from "@/lib/metadata";

type PageProps = { params: Promise<{ domain: string }> };

/**
 * 领域聚合页。
 *
 * 为什么不建 /learning、/course-list、/book-list：那三个都是 308 跳转桩，
 * 规格明令不要复活。领域是「同一批内容的另一种切法」，所以用新路由承载，
 * 不动任何已有 URL。
 *
 * 空领域不生成页面（generateStaticParams 只产出有内容的领域），
 * 避免规格第 4.1 节禁止的「SEO 薄页」。直接访问空领域 → 404。
 */
export async function generateStaticParams() {
  const summaries = await Promise.all(
    DOMAIN_SLUGS.map(async (slug) => ({ slug, summary: await getDomainSummary(slug) })),
  );
  return summaries
    .filter((entry) => (entry.summary?.count ?? 0) > 0)
    .map((entry) => ({ domain: entry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { domain } = await params;
  const found = DOMAINS.find((item) => item.slug === domain);
  if (!found) return { title: "领域未找到" };
  return {
    title: `${found.label} · 学习与笔记`,
    description: found.description,
    alternates: { canonical: buildUrl(`/topics/${found.slug}`) },
  };
}

export default async function TopicDomainPage({ params }: PageProps) {
  const { domain } = await params;
  const found = DOMAINS.find((item) => item.slug === domain);
  if (!found) notFound();

  const summary = await getDomainSummary(found.slug);
  if (!summary || summary.count === 0) notFound();

  return (
    <div className="page-shell">
      <header className="domain-page-head">
        <Link className="domain-page-back" href="/notes">
          ← 全部学习笔记
        </Link>
        <span className="section-kicker">TOPIC / {found.labelEn.toUpperCase()}</span>
        <h1>{found.label}</h1>
        <p className="domain-page-desc">{found.description}</p>
        <p className="domain-page-meta">
          {summary.count} 条公开内容
          {summary.latestDate ? (
            <>
              <span aria-hidden="true"> · </span>
              最近更新 <time dateTime={summary.latestDate}>{summary.latestDate}</time>
            </>
          ) : null}
        </p>
        <ul className="domain-page-subtopics" aria-label="子主题">
          {found.subtopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </header>

      <ul className="domain-page-list">
        {summary.items.map((item) => (
          <li key={`${item.kind}:${item.href}`}>
            <Link href={item.href}>
              <span className="domain-page-kind">{item.kindLabel}</span>
              <span className="domain-page-title">{item.title}</span>
              <time dateTime={item.date}>{item.date}</time>
            </Link>
            <p>{item.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
