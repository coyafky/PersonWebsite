import { CopyButton } from "@/components/copy-button";
import type { GalleryEntryView } from "@/lib/gallery-view-model";

/**
 * 提示词面板 —— **初始即可见**，不需要任何点击展开。
 *
 * 规格要求：
 * - 区分「完整生成提示词」与「原始关键词」，不让用户误以为关键词能复现
 * - 任何可展示 prompt 都能一键复制（复用 copy-button 的错误处理与定时器清理）
 * - 多图但无逐图 prompt 时明确标注「系列共用提示词」
 * - Negative Prompt / 参数属于次要信息，放后面
 */
export function PromptPanel({ entry }: { entry: GalleryEntryView }) {
  const primary = entry.fullPrompt ?? entry.prompt;
  const hasFullPrompt = Boolean(entry.fullPrompt);

  return (
    <div className="gallery-prompt">
      <section className="gallery-prompt-block">
        <header className="gallery-prompt-head">
          <h2>{hasFullPrompt ? "完整生成提示词" : "提示词"}</h2>
          <CopyButton text={primary} />
        </header>
        {entry.sharedPrompt ? (
          <p className="gallery-prompt-note">
            系列共用提示词 · 切换图片不会改变这段提示词
          </p>
        ) : null}
        <pre className="gallery-prompt-text">{primary}</pre>
        {!hasFullPrompt ? (
          <p className="gallery-prompt-note">
            此条目未记录完整生成提示词，只有作者当初留下的关键词。
          </p>
        ) : null}
      </section>

      {hasFullPrompt ? (
        <section className="gallery-prompt-block">
          <header className="gallery-prompt-head">
            <h2>原始关键词</h2>
            <CopyButton text={entry.prompt} />
          </header>
          <p className="gallery-prompt-note">
            最初记下的概念，只有几个词 —— 单靠它复现不出上面的图。
          </p>
          <pre className="gallery-prompt-text gallery-prompt-text--short">
            {entry.prompt}
          </pre>
        </section>
      ) : null}

      {entry.negativePrompt ? (
        <section className="gallery-prompt-block">
          <header className="gallery-prompt-head">
            <h2>Negative Prompt</h2>
            <CopyButton text={entry.negativePrompt} />
          </header>
          <pre className="gallery-prompt-text gallery-prompt-text--short">
            {entry.negativePrompt}
          </pre>
        </section>
      ) : null}

      {entry.params.length > 0 ? (
        <section className="gallery-prompt-block">
          <h2>生成参数</h2>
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
