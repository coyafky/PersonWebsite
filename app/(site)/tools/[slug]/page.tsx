import type { Metadata } from "next";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { notFound } from "next/navigation";
import { CountdownNotes, MusicNotes, PomodoroNotes } from "@/modules/tools/content";
import { TOOL_COMPONENTS } from "@/modules/tools/registry";
import { buildUrl, SITE_NAME } from "@/lib/metadata";
import { getAllToolIds, getTool } from "@/lib/tools/registry";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * 固定清单 → 全部预生成成静态页。
 * 漏了它这个路由就会变成按需渲染（对照 app/(site)/tags/[tag]/page.tsx 的教训）。
 */
export function generateStaticParams() {
  return getAllToolIds().map((slug) => ({ slug }));
}

/** 清单之外的 slug 直接 404，不再走运行时渲染 */
export const dynamicParams = false;

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};

  const url = buildUrl(`/tools/${tool.id}`);
  const ogImage = buildUrl(`/api/og?title=${encodeURIComponent(tool.title)}`);

  return {
    title: tool.title,
    description: tool.summary,
    alternates: { canonical: url },
    openGraph: {
      title: tool.title,
      description: tool.summary,
      type: "website",
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.summary,
      images: [ogImage],
    },
  };
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const Tool = TOOL_COMPONENTS[tool.id];

  return (
    <div className="page-shell">
      <header className="page-header">
        <Button className="button secondary" href="/tools" variant="secondary" size="sm" label="← 所有工具" />
        <Heading level={1}>{tool.title}</Heading>
        <Text as="p" color="secondary">{tool.summary}</Text>
      </header>

      {Tool ? (
        <Tool />
      ) : (
        <p className="tool-note">
          这个工具还没有对应的实现组件，检查 lib/tools/registry.ts 与
          TOOL_COMPONENTS 是否对得上。
        </p>
      )}

      {tool.id === "pomodoro" ? <PomodoroNotes /> : null}
      {tool.id === "countdown" ? <CountdownNotes /> : null}
      {tool.id === "music" ? <MusicNotes /> : null}
    </div>
  );
}
