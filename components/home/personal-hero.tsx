import Link from "next/link";
import type { ActivityItem, LearningTopic } from "@/lib/home-activity";

type PersonalHeroProps = {
  lastUpdated: string | null;
  latestActivity: ActivityItem | null;
  topTopic: LearningTopic | null;
};

/**
 * H02 — Personal Hero
 *
 * 规格要求：5 秒内说清「我是谁 / 在学什么 / 做过什么 / 最近发生了什么」。
 * 右栏不放 AI 生成的陌生人头像（规格明确禁止），改用排版式 Current Status，
 * 数据全部由内容层实时算出，不写死、不假装实时在线。
 */
export function PersonalHero({
  lastUpdated,
  latestActivity,
  topTopic,
}: PersonalHeroProps) {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-main">
        <span className="section-kicker">COYA FENG · 冯科雅</span>
        <h1 id="home-hero-title">
          把学习变成能力，
          <br />
          把想法做成<span className="home-hero-accent">项目。</span>
        </h1>
        <p className="home-hero-lede">
          我关注 AI 应用、外贸业务与数字化工作流，在真实项目里学习、实验，
          并记录过程。这里是我的个人知识花园与实践档案。
        </p>
        <div className="home-hero-actions">
          <Link className="button primary" href="/notes">
            探索我的学习路线 <span aria-hidden="true">→</span>
          </Link>
          <Link className="button secondary" href="/projects">
            查看项目案例
          </Link>
        </div>
        <p className="home-hero-meta">
          计算机科学背景 <span aria-hidden="true">/</span> 广州 · 佛山
        </p>
      </div>

      <aside className="home-status" aria-label="当前状态">
        <p className="home-status-kicker">CURRENT STATUS</p>
        <dl className="home-status-list">
          {topTopic ? (
            <div>
              <dt>最近在读</dt>
              <dd>
                <Link href={topTopic.href}>{topTopic.title}</Link>
                <span className="home-status-sub">
                  已收录 {topTopic.noteCount} 篇
                </span>
              </dd>
            </div>
          ) : null}
          {latestActivity ? (
            <div>
              <dt>最近更新</dt>
              <dd>
                <Link href={latestActivity.href}>{latestActivity.title}</Link>
                <span className="home-status-sub">
                  <time dateTime={latestActivity.date}>{latestActivity.date}</time>
                  <span aria-hidden="true"> · </span>
                  {latestActivity.kindLabel}
                </span>
              </dd>
            </div>
          ) : null}
          <div>
            <dt>在做的事</dt>
            <dd>
              企业 AI 应用 <span aria-hidden="true">·</span> 内容工作流
              <span aria-hidden="true">·</span> 知识库
            </dd>
          </div>
        </dl>
        {lastUpdated ? (
          <p className="home-status-foot">
            站点最后更新 <time dateTime={lastUpdated}>{lastUpdated}</time>
          </p>
        ) : null}
      </aside>
    </section>
  );
}
