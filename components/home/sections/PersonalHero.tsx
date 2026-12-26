import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { ActivityItem, LearningTopic } from "@/lib/home-activity";

type PersonalHeroProps = {
  lastUpdated: string | null;
  latestActivity: ActivityItem | null;
  topTopic: LearningTopic | null;
};

export function PersonalHero({
  lastUpdated,
  latestActivity,
  topTopic,
}: PersonalHeroProps) {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-main">
        <Heading level={1} id="home-hero-title">
          把学习变成能力，
          <br />
          把想法做成<span className="home-hero-accent">项目。</span>
        </Heading>
        <Text as="p" color="secondary" className="home-hero-lede">
          关注 AI 应用、外贸业务与数字化工作流。
          <br />
          这里记录学习、实践和视觉实验。
        </Text>
        <div className="home-hero-actions">
          <Button
            className="button primary"
            variant="primary"
            size="md"
            href="#home-pathways"
            label="选择内容入口"
            endContent={<span aria-hidden="true">↓</span>}
            data-home-cta="explore"
          />
          <Button
            className="button secondary"
            variant="secondary"
            size="md"
            href="/projects"
            label="看项目案例"
            endContent={<span aria-hidden="true">↗</span>}
            data-home-cta="projects"
          />
        </div>
      </div>

      <aside className="home-status" aria-label="当前状态">
        <dl className="home-status-list">
          {topTopic ? (
            <div>
              <dt>最近在读</dt>
              <dd>
                <Link href={topTopic.href} color="inherit" type="inherit">
                  {topTopic.title}
                </Link>
                <Text type="supporting" color="secondary" className="home-status-sub">
                  已收录 {topTopic.noteCount} 篇
                </Text>
              </dd>
            </div>
          ) : null}
          {latestActivity ? (
            <div>
              <dt>最近更新</dt>
              <dd>
                <Link href={latestActivity.href} color="inherit" type="inherit">
                  {latestActivity.title}
                </Link>
                <Text type="supporting" color="secondary" className="home-status-sub">
                  <time dateTime={latestActivity.date}>{latestActivity.date}</time>
                  <span aria-hidden="true"> · </span>
                  {latestActivity.kindLabel}
                </Text>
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
          <Text as="p" type="supporting" color="secondary" className="home-status-foot">
            站点最后更新 <time dateTime={lastUpdated}>{lastUpdated}</time>
          </Text>
        ) : null}
      </aside>
    </section>
  );
}
