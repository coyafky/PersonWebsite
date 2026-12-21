import assert from "node:assert/strict";
import { test } from "node:test";
import { getHomeData } from "./home-view-model.ts";

/**
 * 这些测试锁的是**真实渲染所依赖的契约**，不是某个已经没人用的模型。
 * （旧 lib/home-page.test.ts 断言的 workflow-panel 已从线上首页移除，已删除。）
 */

test("活动流跨类型：不允许单个类型垄断", async () => {
  const { activity } = await getHomeData();
  assert.ok(activity.length > 0, "activity should not be empty");

  const kinds = new Set(activity.map((item) => item.kind));
  assert.ok(
    kinds.size >= 3,
    `expected at least 3 kinds in activity, got ${[...kinds].join(",")}`,
  );

  // 关键回归点：notes 有 94 篇、blog 只有 29 篇，
  // 纯按日期排序会让前 7 条全是「学习」。配额逻辑必须挡住这种情况。
  const noteCount = activity.filter((item) => item.kind === "note").length;
  assert.ok(
    noteCount <= 3,
    `note quota violated: ${noteCount} notes out of ${activity.length}`,
  );
});

test("活动流按日期严格倒序", async () => {
  const { activity } = await getHomeData();
  const dates = activity.map((item) => item.date);
  const sorted = [...dates].sort((a, b) => b.localeCompare(a));
  assert.deepEqual(dates, sorted);
});

test("活动流条目都有可用的链接与 ISO 日期", async () => {
  const { activity } = await getHomeData();
  for (const item of activity) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `bad date: ${item.date}`);
    assert.ok(item.href.startsWith("/"), `bad href: ${item.href}`);
    assert.ok(item.title.length > 0);
  }
});

test("草稿不进入公开 view model", async () => {
  const data = await getHomeData();
  const corpus = JSON.stringify(data);
  // 仓库当前 3 篇 draft 的标题关键词，任何一篇出现都说明过滤失效
  for (const draft of ["我为什么总想继续下一步", "别再每个组件都写一次 fetch", "贴膜小哥开麦了"]) {
    assert.ok(!corpus.includes(draft), `draft leaked: ${draft}`);
  }
});

test("精选项目与精选写作都有数量上限", async () => {
  const { featuredProjects, featuredPosts } = await getHomeData();
  assert.ok(featuredProjects.length <= 3);
  assert.ok(featuredPosts.length <= 3);
});

test("首页四个入口都带有可达的真实代表内容", async () => {
  const { pathways } = await getHomeData();
  assert.deepEqual(
    pathways.map((pathway) => pathway.key),
    ["skills", "international-trade", "gallery", "writing"],
  );
  for (const pathway of pathways) {
    assert.ok(pathway.sample, `${pathway.key} should have a sample`);
    assert.ok(pathway.sample?.href.startsWith("/"));
    assert.ok(pathway.sample?.title.length);
  }
});

test("学习主题只报篇数，不产出任何进度字段", async () => {
  const { topics } = await getHomeData();
  for (const topic of topics) {
    assert.ok(topic.noteCount > 0);
    // 规格硬约束：没有学习状态字段就不许造进度
    assert.equal(
      Object.prototype.hasOwnProperty.call(topic, "progress"),
      false,
      `topic ${topic.collection} must not carry a progress field`,
    );
  }
});
