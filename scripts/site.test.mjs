import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import matter from "gray-matter";

const catalog = JSON.parse(fs.readFileSync("src/catalog.json"));
const urls = new Set(catalog.map((x) => x.url));

test("Every public source and only public sources appear in the catalog", () => {
	const expected = [];
	for (const kind of [
		"blog",
		"notes",
		"gallery",
		"youtube",
		"projects",
		"skills",
		"roles",
		"role-observations",
		"weekly",
		"diary",
		"career",
	]) {
		if (!fs.existsSync("content/" + kind)) continue;
		for (const file of fs.readdirSync("content/" + kind, { recursive: true })) {
			if (!/\.mdx?$/.test(file)) continue;
			const { data } = matter(
				fs.readFileSync("content/" + kind + "/" + file, "utf8"),
			);
			if (data.status !== "published") continue;
			const root =
				kind === "roles"
					? "research/roles"
					: kind === "role-observations"
						? "research/observations"
						: kind;
			expected.push(
				"/" + root + "/" + file.replace(/\.mdx?$/, "").replace(/\/_index$/, ""),
			);
		}
	}
	assert.deepEqual(
		catalog
			.filter((x) => x.kind !== "docs")
			.map((x) => x.url)
			.sort(),
		expected.sort(),
	);
	assert.equal(urls.size, catalog.length);
});
test("Public routes, images and Pagefind exist in the static build", () => {
	for (const { url, image } of catalog) {
		assert.ok(fs.existsSync("dist" + url + "/index.html"), url);
		if (image.startsWith("/")) assert.ok(fs.existsSync("dist" + image), image);
	}
	for (const path of [
		"tools",
		"tools/countdown",
		"labs",
		"international-trade",
		"research",
		"learning",
		"gallery",
		"columns",
		"daily-log",
		"timeline",
		"youtube",
		"skills",
		"projects",
	]) {
		assert.ok(fs.existsSync("dist/" + path + "/index.html"), path);
	}
	assert.ok(fs.existsSync("dist/pagefind/pagefind-entry.json"));
});
