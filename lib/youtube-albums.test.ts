import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { getGarryChenNotes, getShopifyCourseNotes } from "../modules/youtube/service.ts";
import { checkMdxAuthoring } from "./mdx-authoring.ts";
import { YOUTUBE_TOPICS } from "./youtube-albums.ts";

test("YouTube album preserves every imported note with a unique URL and valid topic", async () => {
  const manifest = JSON.parse(await readFile(new URL("../content/youtube/garry-chen/_manifest.json", import.meta.url), "utf8")) as { slug: string }[];
  const notes = await getGarryChenNotes();
  assert.equal(manifest.length, 79);
  assert.equal(notes.length, manifest.length);
  assert.deepEqual(new Set(notes.map(note => note.slug)), new Set(manifest.map(note => note.slug)));
  assert.equal(new Set(notes.map(note => note.videoId)).size, notes.length);
  for (const note of notes) {
    assert.equal(note.status, "published");
    assert.ok(YOUTUBE_TOPICS.some(topic => topic.id === note.topic));
    assert.equal(note.sourceUrl, `https://www.youtube.com/watch?v=${note.videoId}`);
    assert.ok(!note.body.includes("01-Transcripts/"));
    assert.ok(!note.body.includes("[["));
    assert.equal(note.editorialVersion, "2026-12-18-rewrite");
    assert.ok(note.body.includes("## 怎样判断适用范围"));
    assert.ok(note.body.includes("<Accordion"));
  }
});

test("Shopify course covers all 41 sources, distinguishes missing bodies and keeps drafts private", async () => {
  const notes = await getShopifyCourseNotes(true);
  assert.equal(notes.length, 41);
  assert.equal(notes.filter(note => note.completeness === "missing").length, 16);
  assert.equal(new Set(notes.map(note => note.slug)).size, 41);
  assert.equal(new Set(notes.map(note => note.order)).size, 41);
  assert.deepEqual(await getShopifyCourseNotes(), []);
  for (const note of notes) {
    assert.equal(note.status, "draft");
    assert.ok(!note.body.includes("![](https://"));
    await checkMdxAuthoring(note.body);
  }
});

test("all YouTube note bodies compile and pass the site's static MDX contract", async () => {
  for (const note of await getGarryChenNotes()) {
    try { await checkMdxAuthoring(note.body); }
    catch (error) { throw new Error(`Invalid note ${note.slug}`, { cause: error }); }
  }
});
