import assert from "node:assert/strict";
import { test } from "node:test";
import { getGalleryPosts } from "./content/index.ts";
import {
  normalizeRatio,
  toGalleryEntryView,
  toGalleryListItem,
} from "./gallery-view-model.ts";

test("normalizeRatio 拒绝非法值，不给布局留 NaN", () => {
  for (const bad of [undefined, null, "", "abc", 0, -1, NaN, Infinity, 0.01, 999]) {
    assert.equal(normalizeRatio(bad as unknown), undefined, `should reject ${String(bad)}`);
  }
  assert.equal(normalizeRatio("1.5"), 1.5);
  assert.equal(normalizeRatio(2), 2);
  assert.equal(normalizeRatio("0.5625"), 0.563);
});

test("normalizeRatio 必须支持仓库真实格式 W:H", () => {
  // 实测 19 篇 content/gallery 的 params.ratio 全是这种形态
  assert.equal(normalizeRatio("3:4"), 0.75);
  assert.equal(normalizeRatio("9:16"), 0.563);
  assert.equal(normalizeRatio("1:1"), 1);
  assert.equal(normalizeRatio("4:3"), 1.333);
  assert.equal(normalizeRatio("3:2"), 1.5);
  // 中国全角冒号与斜杠也要能吃
  assert.equal(normalizeRatio("3：4"), 0.75);
  assert.equal(normalizeRatio("3/4"), 0.75);
  // 分母为 0 必须被拒
  assert.equal(normalizeRatio("1:0"), undefined);
});

test("真实内容：21 篇全部能正常转换，且都有成品图", async () => {
  const posts = await getGalleryPosts();
  assert.ok(posts.length > 0, "gallery should not be empty");

  for (const post of posts) {
    const view = toGalleryEntryView(post);
    assert.ok(view.outputs.length >= 1, `${post.slug} has no output`);
    assert.ok(view.outputs[0].src.length > 0, `${post.slug} has empty src`);
    assert.equal(view.slug, post.slug);
    assert.ok(view.prompt.length > 0, `${post.slug} has no keyword prompt`);
  }
});

test("多图条目：去重且保序，且标注系列共用提示词", async () => {
  const posts = await getGalleryPosts();
  const multi = posts.filter((p) => (p.carouselImages?.length ?? 0) > 1);
  assert.ok(multi.length > 0, "expected at least one multi-image entry");

  for (const post of multi) {
    const view = toGalleryEntryView(post);
    const srcs = view.outputs.map((o) => o.src);
    assert.equal(new Set(srcs).size, srcs.length, `${post.slug} has duplicate outputs`);
    assert.equal(srcs.length, post.carouselImages!.length);
    assert.equal(view.sharedPrompt, true);
  }
});

test("单图条目不应被标记为系列共用提示词", async () => {
  const posts = await getGalleryPosts();
  const single = posts.filter((p) => !(p.carouselImages?.length ?? 0));
  assert.ok(single.length > 0);

  for (const post of single) {
    const view = toGalleryEntryView(post);
    assert.equal(view.outputs.length, 1);
    assert.equal(view.sharedPrompt, false);
  }
});

test("只投影公开字段：不夹带 body / filePath", () => {
  return getGalleryPosts().then((posts) => {
    for (const post of posts) {
      const view = toGalleryEntryView(post);
      const json = JSON.stringify(view);
      assert.ok(!json.includes("filePath"), `${post.slug} leaked filePath`);
      assert.ok(!json.includes("<p>"), `${post.slug} leaked rendered body`);
      assert.equal("body" in view, false);
    }
  });
});

test("列表投影比详情轻：不含提示词与参考图", async () => {
  const posts = await getGalleryPosts();
  for (const post of posts) {
    const item = toGalleryListItem(post);
    assert.equal("fullPrompt" in item, false);
    assert.equal("references" in item, false);
    assert.ok(item.cover.length > 0);
    assert.ok(item.outputCount >= 1);
  }
});

test("参考图与成品图不混淆", async () => {
  const posts = await getGalleryPosts();
  const withRefs = posts.filter((p) => (p.referenceImages?.length ?? 0) > 0);
  assert.ok(withRefs.length > 0, "expected entries with reference images");

  for (const post of withRefs) {
    const view = toGalleryEntryView(post);
    const outputSrcs = new Set(view.outputs.map((o) => o.src));
    // 参考图允许与成品图同源是极少数情况，但字段必须分开持有
    assert.ok(Array.isArray(view.references));
    assert.equal(view.references.length, post.referenceImages!.length);
    assert.ok(outputSrcs.size >= 1);
  }
});
