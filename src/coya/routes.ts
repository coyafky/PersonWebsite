import records from "../catalog.json";
import { DOMAINS } from "./content-domains";
import { TOOLS } from "./tools";
import { INTERNATIONAL_TRADE_TOOLS } from "./international-trade-tools";
import { INTERNATIONAL_TRADE_APPLICATIONS } from "./trade";
import { ROADMAP_DOMAINS } from "./ui-roadmap";

type Entry = (typeof records)[number];
type Link = {
	title: string;
	url: string;
	summary?: string;
	date?: string;
	image?: string;
};
export type Section = Link & { links: Link[]; article?: Entry; tool?: string };

export function sections() {
	const pages: Section[] = [];
	function add(url: string, title: string, links: Link[] = [], summary = "") {
		const page: Section = { url, title, links, summary };
		pages.push(page);
		return page;
	}
	const byKind = (kind: string) => records.filter((x) => x.kind === kind);
	const blog = byKind("blog");
	const notes = byKind("notes");
	const videos = byKind("youtube");
	for (const [kind, title] of Object.entries({
		blog: "博客",
		gallery: "视觉作品",
		skills: "技能",
		projects: "项目",
		docs: "项目文档",
	})) {
		add("/" + kind, title, byKind(kind));
	}
	add("/blog/archive", "写作归档", blog);
	add(
		"/daily-log",
		"每日记录",
		records.filter((x) => ["blog", "weekly", "diary"].includes(x.kind)),
	);
	add(
		"/timeline",
		"时间线",
		records.filter((x) => x.date),
	);
	const courses = notes.filter((x) => x.url.split("/").length === 4);
	add("/learning", "学习笔记", courses);
	add(
		"/youtube",
		"视频笔记",
		["garry-chen", "shopify-course"].map((slug, i) => {
			const url = "/youtube/" + slug;
			return add(
				url,
				i ? "Shopify 课程" : "Garry Chen",
				videos.filter((v) => v.url.startsWith(url + "/")).reverse(),
				"暂无公开笔记",
			);
		}),
	);
	add("/research", "人物研究", [
		...byKind("roles"),
		...byKind("role-observations"),
	]);
	for (const item of records) {
		if (item.kind === "blog") continue;
		const children =
			item.kind === "roles"
				? byKind("role-observations").filter((x) =>
						x.url.startsWith(
							item.url.replace("/roles/", "/observations/") + "/",
						),
					)
				: courses.includes(item)
					? notes
							.filter((x) => x.url.startsWith(item.url + "/"))
							.sort((a, b) => a.order - b.order || a.url.localeCompare(b.url))
					: [];
		add(item.url, item.title, children, item.summary).article = item;
	}
	function groups(items: Entry[], root: string) {
		return [...new Set(items.flatMap((x) => x.tags))].sort().map((tag) => {
			const group = items.filter((x) => x.tags.includes(tag));
			const url = root + "/" + tag;
			add(url, tag, group);
			return { url, title: tag + " · " + group.length };
		});
	}
	add("/columns", "写作专栏", groups(blog, "/columns"));
	add("/tags/cloud", "全部标签", groups(records, "/tags"));
	add(
		"/topics",
		"主题",
		DOMAINS.map((d) =>
			add(
				"/topics/" + d.slug,
				d.label,
				records.filter((x) => x.domains.includes(d.slug)),
			),
		),
	);
	add(
		"/tools",
		"工具",
		TOOLS.map((t) => {
			const page = add("/tools/" + t.id, t.title, [], t.summary);
			page.tool = t.id;
			return page;
		}),
	);
	add("/labs", "Labs", [
		add(
			"/labs/ui-roadmap",
			"UI 设计学习地图",
			ROADMAP_DOMAINS.map((d) => ({
				title: d.title,
				summary: d.concepts.join(" · "),
				url: blog.find((x) => x.url === "/blog/" + d.article)?.url || "",
			})),
		),
		add("/labs/motion", "动效实验"),
		add(
			"/labs/mdx",
			"文章排版实验",
			blog.filter((x) => /MDX|Markdown/i.test(x.title)),
		),
	]);
	add(
		"/facebook-marketing",
		"Facebook 海外营销",
		blog
			.filter((x) => x.series === "Facebook 海外营销")
			.sort((a, b) => a.order - b.order),
		"课程整理中，公开后将在这里按课次展示。",
	);
	add("/international-trade", "国际贸易", [
		...INTERNATIONAL_TRADE_APPLICATIONS.filter(
			(x) => !x.href.startsWith("/blog/") || blog.some((b) => b.url === x.href),
		).map((x) => ({ title: x.name, url: x.href, summary: x.description })),
		...records.filter((x) => x.domains.includes("international-trade")),
		...INTERNATIONAL_TRADE_TOOLS.map((x) => ({
			title: x.name,
			url: x.href,
			summary: x.description,
		})),
	]);
	return pages;
}
