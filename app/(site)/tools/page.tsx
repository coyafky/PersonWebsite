import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { CollectionList } from "@/components/collection-list";
import { TOOLS } from "@/lib/tools/registry";

export const metadata = {
  title: "实用工具",
  description:
    "可以直接用的小工具：番茄钟、倒计时。全部在浏览器本地运行，不需要登录，也不会上传任何数据。",
};

export default function ToolsPage() {
  return (
    <div className="page-shell tools-page">
      <CollectionList
        title="实用工具"
        description="为日常工作做的小工具。打开即可使用，无需登录。"
      >
        <div className="tool-index-grid">
          {TOOLS.map((tool) => (
            <Link
              className="tool-index-card"
              href={`/tools/${tool.id}`}
              key={tool.id}
              color="inherit"
              type="inherit"
            >
              <Heading level={2} className="tool-index-title">{tool.title}</Heading>
              <Text as="p" color="secondary" className="tool-index-summary">{tool.summary}</Text>
              <ul className="tool-index-keywords">
                {tool.keywords.map((keyword) => (
                  <li key={keyword}>{keyword}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </CollectionList>
    </div>
  );
}
