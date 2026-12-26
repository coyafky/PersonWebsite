import {
	LIGHTING_DIRECTIONS,
	STYLE_TEMPLATES,
	VISUAL_DIMENSIONS,
	DEFAULT_DIMENSIONS,
} from "./lesson-data.mjs";
import fs from "node:fs";
import path from "node:path";
import { parse, stringify } from "yaml";

// Keep original MDX editable. Never execute JSX from the content tree.
function markdown(body) {
	return body
		.split(/(^```[^\n]*\n[\s\S]*?^```.*$)/gm)
		.map((part, i) =>
			i % 2
				? part
				: part
						.replace(
							/<Terminal ([\s\S]*?)\]\}\s*\/>/g,
							(_, attrs) =>
								"\n**" +
								attribute(attrs, "title") +
								"**\n\n```text\n" +
								Array.from(
									attrs.matchAll(/(command|output):\s*("(?:[^"\\]|\\.)*")/g),
									(m) => (m[1] === "command" ? "$ " : "") + JSON.parse(m[2]),
								).join("\n") +
								"\n```\n",
						)
						.replace(
							/<(Callout|Accordion|ImageCaptionGrid|ImageTextList|ImageTextItem|ImageCaptionItem)\b([^>]*)>/g,
							(_, type, a) => {
								const get = (k) => attribute(a, k);
								if (type === "Accordion")
									return (
										"\n<details><summary>" + get("title") + "</summary>\n\n"
									);
								return (
									[
										get("title") && "**" + get("title") + "**",
										get("intro"),
										get("src") && "![" + get("alt") + "](" + get("src") + ")",
										get("description"),
										get("caption"),
									]
										.filter(Boolean)
										.join("\n\n") + "\n\n"
								);
							},
						)
						.replace(/<\/Accordion>/g, "\n</details>\n")
						.replace(/<\/(Callout|ImageCaptionGrid|ImageTextList)>/g, "\n")
						.replace(/<VisualStorytellingFramework\s*\/>/g, () =>
							DEFAULT_DIMENSIONS.map(
								(x) => "**" + x.title + "** · " + x.description,
							).join("\n\n"),
						)
						.replace(/<VisualDnaBuilder([^>]*)\/>/g, (_, a) =>
							[
								attribute(a, "initialSubject"),
								...STYLE_TEMPLATES.map(
									(x) => "**" + x.label + "** · " + x.description,
								),
								...VISUAL_DIMENSIONS.map(
									(x) => "- " + x.label + " · " + x.description,
								),
							].join("\n\n"),
						)
						.replace(/<LightingDirectionCarousel\s*\/>/g, () =>
							LIGHTING_DIRECTIONS.map(
								(x) =>
									"![" +
									x.label +
									"](" +
									x.src +
									")\n\n**" +
									x.label +
									"** · " +
									x.description +
									"\n\n" +
									x.prompt,
							).join("\n\n"),
						),
		)
		.join("");
}
function attribute(s, k) {
	return s.match(new RegExp("\\\\b" + k + '="([^"]*)"'))?.[1] || "";
}

const labels = {
	blog: "博客",
	notes: "学习笔记",
	projects: "项目",
	skills: "技能",
	gallery: "视觉作品",
	youtube: "视频笔记",
	roles: "研究人物",
	"role-observations": "研究观察",
	diary: "日记",
	weekly: "周报",
	career: "职业",
	docs: "项目文档",
};
const catalog = [];
const outputs = new Map();
for (const kind of Object.keys(labels)) {
	const root = kind === "docs" ? "docs" : "content/" + kind;
	if (!fs.existsSync(root)) continue;
	for (const file of fs.readdirSync(root, { recursive: true }).sort()) {
		if (
			!/\.mdx?$/.test(file) ||
			(kind === "docs" && !/^(research|architecture)\/[^/]+\.md$/.test(file))
		)
			continue;
		const raw = fs.readFileSync(path.join(root, file), "utf8");
		const header = (
			file === "2026-10-09-blue-haired-maid-closeup.md" &&
			!raw.includes("\n---")
				? raw + "\n---"
				: raw
		).match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
		const d = header ? parse(header[1]) : {};
		if (
			kind === "docs"
				? d.status && d.status !== "published"
				: d.status !== "published"
		)
			continue;
		const body = markdown(raw.slice(header?.[0].length || 0));
		const slug = file.replace(/\.mdx?$/, "");
		const route =
			{ roles: "research/roles", "role-observations": "research/observations" }[
				kind
			] || kind;
		const url = "/" + route + "/" + slug.replace(/\/_index$/, "");
		const title =
			d.title || d.displayName || body.match(/^# (.+)$/m)?.[1] || slug;
		const date = String(d.date || d.observedAt || "");
		const tags = d.tags || [];
		const summary = d.summary || d.headline || "";
		const image =
			typeof d.image === "string"
				? d.image
				: typeof d.cover === "string"
					? d.cover
					: "";
		const entry = {
			kind,
			url,
			title,
			date,
			tags,
			summary,
			image,
			series: d.series || "",
			domains: d.domains || [],
			order: d.seriesOrder ?? d.readingOrder ?? 0,
		};
		catalog.push(entry);
		if (kind === "blog") {
			const meta = {
				title,
				published: date,
				description: summary,
				tags,
				category: d.series || labels[kind],
				draft: false,
			};
			if (image) meta.image = image;
			if (d.updated) meta.updated = d.updated;
			outputs.set(
				"posts/" + slug + ".md",
				"---\n" + stringify(meta) + "---\n" + body,
			);
		} else {
			const media = [...(d.carouselImages || []), ...(d.referenceImages || [])]
				.map((x) => (typeof x === "string" ? { src: x, label: "参考图" } : x))
				.filter((x) => x.src !== image)
				.map((x) => "![" + (x.label || title) + "](" + x.src + ")");
			const extra = [
				...media,
				d.sourceUrl && "[原始来源](" + d.sourceUrl + ")",
				d.fullPrompt && "## 提示词\n\n" + d.fullPrompt,
				d.negativePrompt && "## 负面提示词\n\n" + d.negativePrompt,
				d.model && "模型 · " + d.model,
			].filter(Boolean);
			outputs.set("library" + url + ".md", [body, ...extra].join("\n\n"));
		}
	}
}
if (new Set(catalog.map((x) => x.url)).size !== catalog.length)
	throw Error("Duplicate route");
for (const dir of ["posts", "library"]) {
	const root = "src/content/" + dir;
	if (fs.existsSync(root))
		for (const file of fs.readdirSync(root, { recursive: true })) {
			if (file.endsWith(".md") && !outputs.has(dir + "/" + file))
				fs.unlinkSync(root + "/" + file);
		}
}
for (const [name, body] of outputs) {
	const file = "src/content/" + name;
	fs.mkdirSync(path.dirname(file), { recursive: true });
	const rendered = body
		.replace(/^\x60{3}gitignore$/gm, "```text")
		.replace(/\[([^\]]+)\]\((\/blog\/[^)#?]+)\)/g, (link, label, url) =>
			catalog.some((item) => item.url === url.replace(/\/$/, ""))
				? link
				: label,
		)
		.replaceAll(
			"/learning/ai-image-generation/2026-08-22-what-is-ai-image-generation",
			"/notes/course/gpt-image-2/",
		);
	fs.writeFileSync(file, rendered);
}
fs.writeFileSync(
	"src/catalog.json",
	JSON.stringify(catalog.sort((a, b) => b.date.localeCompare(a.date))),
);
console.log(
	"Public records",
	Object.fromEntries(
		Object.keys(labels).map((k) => [
			k,
			catalog.filter((e) => e.kind === k).length,
		]),
	),
);
