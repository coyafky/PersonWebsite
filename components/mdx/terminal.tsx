import { Card } from "@astryxdesign/core/Card";
import { CodeBlock } from "@astryxdesign/core/CodeBlock";
import { CopyButton } from "@/components/copy-button";

type TerminalLine = { command: string; output?: string };

export function Terminal({
  lines,
  title = "终端示例",
}: {
  lines: TerminalLine[];
  title?: string;
}) {
  return (
    <Card className="mdx-terminal" padding={0}>
      <figcaption>
        <span>{title}</span>
        <CopyButton text={lines.map((line) => line.command).join("\n")} />
      </figcaption>
      <div
        className="mdx-terminal-content"
        tabIndex={0}
        role="region"
        aria-label={title}
      >
        {lines.map((line, index) => (
          <div key={index}>
            <CodeBlock
              code={line.command}
              language="bash"
              hasLanguageLabel={false}
              hasCopyButton={false}
              size="sm"
              container="section"
              width="100%"
            />
            {line.output ? (
              <pre className="mdx-terminal-output">
                <code>{line.output}</code>
              </pre>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
