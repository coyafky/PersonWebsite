import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SECTION_IDS,
  getEnabledSections,
  homeSections,
  type SectionConfig,
} from "../config/home-sections.ts";

test("区块 id 不重复", () => {
  const ids = homeSections.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("所有 id 都在封闭集合内", () => {
  for (const section of homeSections) {
    assert.ok(
      (SECTION_IDS as readonly string[]).includes(section.id),
      `unknown section id: ${section.id}`,
    );
  }
});

test("hero 恰好一个且必须启用", () => {
  const heroes = homeSections.filter((s) => s.id === "hero");
  assert.equal(heroes.length, 1);
  assert.equal(heroes[0].enabled, true);
});

test("默认顺序稳定（改顺序必须先改测试，避免静默重排）", () => {
  assert.deepEqual(
    getEnabledSections().map((s) => s.id),
    ["hero", "activity", "learning", "projects", "writing", "lab", "contact"],
  );
});

test("关掉一个区块不影响其它区块的顺序", () => {
  const config: SectionConfig[] = homeSections.map((s) =>
    s.id === "lab" ? { ...s, enabled: false } : s,
  );
  assert.deepEqual(
    getEnabledSections(config).map((s) => s.id),
    ["hero", "activity", "learning", "projects", "writing", "contact"],
  );
});
