import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { lexicalToPlainText, normalizePayloadPage } from "./normalize.ts";

const fixturesDir = join(import.meta.dirname, "fixtures");
const fixturePath = join(fixturesDir, "payload-page-home.json");
const snapshotPath = join(fixturesDir, "payload-page-home.normalized.json");

function loadFixture(): unknown {
  return JSON.parse(readFileSync(fixturePath, "utf8"));
}

function richText(text: string) {
  return {
    root: {
      type: "root",
      children: [{ type: "paragraph", children: [{ type: "text", text }] }],
    },
  };
}

function pageResponse(overrides: Record<string, unknown> = {}) {
  return {
    docs: [
      {
        id: 99,
        title: "Test page",
        slug: "test-page",
        layout: [],
        meta: {},
        ...overrides,
      },
    ],
  };
}

test("normalizePayloadPage on real Payload home fixture matches snapshot", () => {
  const warnings: string[] = [];
  const page = normalizePayloadPage(loadFixture(), { onWarning: (m) => warnings.push(m) });

  if (process.env.UPDATE_PAYLOAD_SNAPSHOT === "1") {
    writeFileSync(snapshotPath, `${JSON.stringify(page, null, 2)}\n`);
  }
  const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));
  assert.deepEqual(page, snapshot);
});

test("fixture结构：hero / 6 个 content 列 / image / callout，archive 被跳过并告警", () => {
  const warnings: string[] = [];
  const page = normalizePayloadPage(loadFixture(), { onWarning: (m) => warnings.push(m) });

  assert.equal(page.title, "Home");
  assert.equal(page.slug, "home");

  // hero：Lexical richText + 2 个链接 + large 变体图片
  assert.ok(page.hero);
  assert.equal(
    lexicalToPlainText(page.hero?.nodes),
    "Payload Website TemplateVisit the admin dashboard to begin managing this site's content. The code for this template is completely open-source and can be found on our Github.",
  );
  assert.deepEqual(page.hero?.links, [
    { label: "All posts", href: "/posts", newTab: false },
    { label: "Contact", href: "/contact", newTab: false },
  ]);
  assert.equal(page.hero?.image?.src, "/api/media/file/image-hero1-8-1400x788.webp");
  assert.equal(page.hero?.image?.width, 1400);
  assert.equal(page.hero?.image?.height, 788);

  // blocks：6 个 content 列 → richText；mediaBlock → image；cta → callout；archive 跳过
  assert.deepEqual(page.blocks.map((block) => block.type), [
    "richText",
    "richText",
    "richText",
    "richText",
    "richText",
    "richText",
    "image",
    "callout",
  ]);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /archive block skipped/);

  assert.equal(lexicalToPlainText(page.blocks[0]?.type === "richText" ? page.blocks[0].nodes : []), "Core features");

  const imageBlock = page.blocks.find((block) => block.type === "image");
  assert.ok(imageBlock && imageBlock.type === "image");
  assert.equal(imageBlock.image.src, "/api/media/file/image-post2-8-1400x788.webp");
  assert.equal(imageBlock.image.alt, "Curving abstract shapes with an orange and blue gradient");
  assert.equal(imageBlock.image.width, 1400);
  assert.equal(imageBlock.image.height, 788);
  assert.equal(imageBlock.caption, "Photo by Andrew Kliatskyi on Unsplash.");

  const callout = page.blocks.find((block) => block.type === "callout");
  assert.ok(callout && callout.type === "callout");
  assert.equal(callout.tone, "info");
  assert.deepEqual(callout.links, [{ label: "All posts", href: "/posts", newTab: false }]);
  assert.match(lexicalToPlainText(callout.body), /This is a call to action/);

  // meta：og 变体图片
  assert.equal(page.meta.title, "Factory-direct wheels and industrial components");
  assert.ok(page.meta.description?.includes("Meridian supplies"));
  assert.equal(page.meta.image?.src, "/api/media/file/image-hero1-8-1200x630.webp");
  assert.equal(page.meta.image?.width, 1200);
  assert.equal(page.meta.image?.height, 630);
});

test("assetBaseUrl 只拼接站内相对媒体地址", () => {
  const page = normalizePayloadPage(loadFixture(), {
    assetBaseUrl: "https://cms.example.com/",
    onWarning: () => {},
  });
  assert.equal(page.hero?.image?.src, "https://cms.example.com/api/media/file/image-hero1-8-1400x788.webp");
  assert.equal(page.meta.image?.src, "https://cms.example.com/api/media/file/image-hero1-8-1200x630.webp");
});

test("响应缺少必要字段时抛 Zod 校验错误", () => {
  assert.throws(
    () => normalizePayloadPage({ docs: [{ id: 1, slug: "missing-title" }] }),
    /title/,
  );
  assert.throws(() => normalizePayloadPage({ docs: [] }), /no docs/);
});

test("未知 blockType 被跳过并告警，已知 block 继续渲染", () => {
  const warnings: string[] = [];
  const page = normalizePayloadPage(
    pageResponse({
      layout: [
        { blockType: "futureWidget", data: { anything: true } },
        { blockType: "content", columns: [{ size: "full", richText: richText("Known content") }] },
      ],
    }),
    { onWarning: (m) => warnings.push(m) },
  );

  assert.equal(page.blocks.length, 1);
  assert.equal(page.blocks[0]?.type, "richText");
  assert.ok(warnings.some((message) => message.includes("unsupported block skipped: futureWidget")));
});

test("链接白名单：丢弃 javascript:、保留 http/https/mailto/站内路径，并归一化 newTab", () => {
  const warnings: string[] = [];
  const page = normalizePayloadPage(
    pageResponse({
      hero: {
        type: "highImpact",
        richText: richText("Hello"),
        media: null,
        links: [
          { link: { url: "javascript:alert(1)", label: "Bad", newTab: true } },
          { link: { url: "https://example.com/a", label: "External", newTab: true } },
          { link: { url: "mailto:hi@example.com", label: "Mail", newTab: null } },
          { link: { url: "/posts", label: "Local", newTab: false } },
          {
            link: {
              type: "reference",
              url: null,
              label: "Reference",
              doc: { relationTo: "posts", value: { slug: "hello-world" } },
            },
          },
          { link: { url: "//evil.example/phish", label: "Protocol relative" } },
        ],
      },
    }),
    {
      resolveDocHref: (doc) => (doc.slug ? `/posts/${doc.slug}` : undefined),
      onWarning: (message) => warnings.push(message),
    },
  );

  assert.deepEqual(page.hero?.links, [
    { label: "External", href: "https://example.com/a", newTab: true },
    { label: "Mail", href: "mailto:hi@example.com", newTab: false },
    { label: "Local", href: "/posts", newTab: false },
    { label: "Reference", href: "/posts/hello-world", newTab: false },
  ]);
});

test("富文本里的链接节点同样被白名单清洗", () => {
  const page = normalizePayloadPage(
    pageResponse({
      layout: [
        {
          blockType: "content",
          columns: [
            {
              richText: {
                root: {
                  type: "root",
                  children: [
                    {
                      type: "paragraph",
                      children: [
                        {
                          type: "link",
                          fields: { url: "javascript:alert(1)", newTab: true },
                          children: [{ type: "text", text: "unsafe" }],
                        },
                        {
                          type: "link",
                          fields: { url: "/safe", newTab: true },
                          children: [{ type: "text", text: "safe" }],
                        },
                      ],
                    },
                  ],
                },
              },
            },
          ],
        },
      ],
    }),
  );

  const first = page.blocks[0];
  assert.ok(first && first.type === "richText");
  const links = first.nodes[0]?.children ?? [];
  assert.equal(links[0]?.fields?.url, undefined);
  assert.equal(links[0]?.fields?.newTab, true);
  assert.equal(links[1]?.fields?.url, "/safe");
});

test("archive selectedDocs → cardGrid，标题取 intro 标题，href 由 resolveDocHref 决定", () => {
  const warnings: string[] = [];
  const page = normalizePayloadPage(
    pageResponse({
      layout: [
        {
          blockType: "archive",
          introContent: {
            root: {
              type: "root",
              children: [
                { type: "heading", tag: "h2", children: [{ type: "text", text: "Latest notes" }] },
              ],
            },
          },
          selectedDocs: [
            {
              relationTo: "posts",
              value: { id: 7, title: "Hello", slug: "hello", description: "Summary text" },
            },
            { relationTo: "posts", value: 12 },
          ],
        },
      ],
    }),
    {
      resolveDocHref: (doc) => (doc.slug ? `/posts/${doc.slug}` : undefined),
      onWarning: (message) => warnings.push(message),
    },
  );

  assert.deepEqual(page.blocks, [
    {
      type: "cardGrid",
      title: "Latest notes",
      columns: 3,
      items: [{ title: "Hello", description: "Summary text", href: "/posts/hello" }],
    },
  ]);
  assert.equal(warnings.length, 0);
});
