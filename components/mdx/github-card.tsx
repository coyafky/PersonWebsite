import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

export type GitHubCardProps = {
  repository: string;
  name: string;
  description: string;
  url: string;
  language?: string;
  stars?: number;
  forks?: number;
  license?: string;
};

export function GitHubCard({
  repository,
  name,
  description,
  url,
  language,
  stars,
  forks,
  license,
}: GitHubCardProps) {
  return (
    <Card className="mdx-github-card" padding={4}>
      <Link
        className="mdx-github-card-link"
        href={url}
        isExternalLink
        color="inherit"
        type="inherit"
        newTabLabel="（在新标签页打开）"
      >
        <div className="mdx-github-card-header">
          <span className="mdx-github-card-mark" aria-hidden="true">
            GH
          </span>
          <span className="mdx-github-card-source">{repository}</span>
          <span className="mdx-github-card-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        <Heading level={3}>{name}</Heading>
        <Text as="p" color="secondary" className="mdx-github-card-description">
          {description}
        </Text>
        <div className="mdx-github-card-meta" aria-label="项目快照信息">
          {language ? <span>{language}</span> : null}
          {typeof stars === "number" ? <span>★ {stars} stars</span> : null}
          {typeof forks === "number" ? <span>⑂ {forks} forks</span> : null}
          {license ? <span>{license}</span> : null}
        </div>
      </Link>
      <Text as="p" type="supporting" color="secondary" className="mdx-github-card-note">
        作者核验时记录的公开信息，数据可能过期。
      </Text>
    </Card>
  );
}
