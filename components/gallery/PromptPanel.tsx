import { CodeBlock } from "@astryxdesign/core/CodeBlock";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import type { GalleryEntryView } from "@/lib/gallery-view-model";

export function PromptPanel({ entry }: { entry: GalleryEntryView }) {
  const primary = entry.fullPrompt ?? entry.prompt;
  const hasFullPrompt = Boolean(entry.fullPrompt);

  return (
    <div className="gallery-prompt">
      <section className="gallery-prompt-block">
        <header className="gallery-prompt-head">
          <Heading level={2}>{hasFullPrompt ? "完整生成提示词" : "提示词"}</Heading>
        </header>
        {entry.sharedPrompt ? (
          <Text as="p" type="supporting" color="secondary" className="gallery-prompt-note">
            系列共用提示词 · 切换图片不会改变这段提示词
          </Text>
        ) : null}
        <CodeBlock
          code={primary}
          language="plaintext"
          hasLanguageLabel={false}
          hasCopyButton
          isWrapped
          width="100%"
          className="gallery-prompt-code"
        />
        {!hasFullPrompt ? (
          <Text as="p" type="supporting" color="secondary" className="gallery-prompt-note">
            此条目未记录完整生成提示词，只有作者当初留下的关键词。
          </Text>
        ) : null}
      </section>

      {hasFullPrompt ? (
        <section className="gallery-prompt-block">
          <header className="gallery-prompt-head">
            <Heading level={2}>原始关键词</Heading>
          </header>
          <Text as="p" type="supporting" color="secondary" className="gallery-prompt-note">
            最初记下的概念，只有几个词 —— 单靠它复现不出上面的图。
          </Text>
          <CodeBlock
            code={entry.prompt}
            language="plaintext"
            hasLanguageLabel={false}
            hasCopyButton
            width="100%"
            className="gallery-prompt-code"
          />
        </section>
      ) : null}

      {entry.negativePrompt ? (
        <section className="gallery-prompt-block">
          <header className="gallery-prompt-head">
            <Heading level={2}>Negative Prompt</Heading>
          </header>
          <CodeBlock
            code={entry.negativePrompt}
            language="plaintext"
            hasLanguageLabel={false}
            hasCopyButton
            width="100%"
            className="gallery-prompt-code"
          />
        </section>
      ) : null}

      {entry.params.length > 0 ? (
        <section className="gallery-prompt-block">
          <Heading level={2}>生成参数</Heading>
          <dl className="gallery-params">
            {entry.params.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </div>
  );
}
