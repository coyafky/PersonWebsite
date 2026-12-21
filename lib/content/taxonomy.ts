import { getBlogPosts } from "../../modules/blog/service.ts";
import { getProjectPosts } from "../../modules/projects/service.ts";
import { getCareerPosts, readAllNoteGroups } from "../../modules/notes/archive-service.ts";
import { decodeSlug } from "./reader.ts";
import type {
  BlogPost,
  BookIndexPost,
  BookNotePost,
  CareerPost,
  ContentKind,
  CourseIndexPost,
  CourseNotePost,
  LearningPost,
  ProjectPost,
} from "./schemas.ts";

export type GetContentByTagOptions = {
  page?: number;
  pageSize?: number;
};

export type TaggedContentByKind = {
  blog: BlogPost[];
  /**
   * diary / weekly 两个字段曾在此（2026-09-20 为修「只在日记里出现的标签
   * 点进去 404」而补齐）。2026-10-07 两个模块整体下架、内容归档，
   * 于是连同 tags 页的渲染段一起移除 —— 留着会渲染出指向 308 桩的链接。
   *
   * ⚠️ 若日后恢复日记/周记，要同时补回三处：本类型、getContentByTag 的扫描、
   * 以及 app/(site)/tags/[tag]/page.tsx 的渲染段。漏掉任一处就会出现
   * 「标签列得出来但点进去没有」的老问题。
   */
  projects: ProjectPost[];
  career: CareerPost[];
  learning: LearningPost[];
  bookIndex: BookIndexPost[];
  bookNote: BookNotePost[];
  courseIndex: CourseIndexPost[];
  courseNote: CourseNotePost[];
};

export async function getContentByTag(
  tag: string,
  // _opts is accepted-but-ignored in v0.2; pagination kicks in later.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _opts?: GetContentByTagOptions,
): Promise<{
  items: TaggedContentByKind;
  totalByKind: Record<keyof TaggedContentByKind, number>;
}> {
  // ⚠️ 必须先解码。动态段拿到的 params 可能是**未解码**的字符串
  // （例如 URL 里的 "AI%20Skill"），而正文里的标签写的是 "AI Skill" ——
  // 不解码就 0 命中，页面走 notFound()，标签页变成 404。
  // 实测：getContentByTag("AI Skill") 命中 7；getContentByTag("AI%20Skill") 命中 0。
  // 这与 getContentBySlug 用 decodeSlug 处理 slug 是同一个坑，只是当初漏了 tag。
  // decodeSlug 内部有 try/catch：标签里出现字面 % 而非法转义时会原样返回。
  const needle = decodeSlug(tag).toLowerCase();
  const matchesTag = (t: string | undefined) => t?.toLowerCase() === needle;

  // diary / weekly 已下架，不再参与标签聚合（见 TaggedContentByKind 注释）。
  const [blog, projects, career, notePosts] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getCareerPosts(),
    readAllNoteGroups(),
  ]);

  const {
    learning: learningPosts,
    bookIndex: bookIndexPosts,
    bookNote: bookNotePosts,
    courseIndex: courseIndexPosts,
    courseNote: courseNotePosts,
  } = notePosts;

  const blogMatches = blog.filter((p) => p.tags.some(matchesTag));
  // The project schema does not currently carry a `tags` field, so projects
  // contribute zero matches for any tag. We still read them in parallel to
  // keep the cross-collection contract stable for future schema additions.
  void projects;
  const careerMatches = career.filter((p) =>
    (p.tags ?? []).some(matchesTag),
  );
  const learningMatches = learningPosts.filter((p) => p.tags.some(matchesTag));
  const bookIndexMatches = bookIndexPosts.filter((p) => p.tags.some(matchesTag));
  const bookNoteMatches = bookNotePosts.filter((p) => p.tags.some(matchesTag));
  const courseIndexMatches = courseIndexPosts.filter((p) => p.tags.some(matchesTag));
  const courseNoteMatches = courseNotePosts.filter((p) => p.tags.some(matchesTag));

  const items: TaggedContentByKind = {
    blog: blogMatches,
    projects: [],
    career: careerMatches,
    learning: learningMatches,
    bookIndex: bookIndexMatches,
    bookNote: bookNoteMatches,
    courseIndex: courseIndexMatches,
    courseNote: courseNoteMatches,
  };

  const totalByKind: Record<keyof TaggedContentByKind, number> = {
    blog: blogMatches.length,
    projects: 0,
    career: careerMatches.length,
    learning: learningMatches.length,
    bookIndex: bookIndexMatches.length,
    bookNote: bookNoteMatches.length,
    courseIndex: courseIndexMatches.length,
    courseNote: courseNoteMatches.length,
  };

  return { items, totalByKind };
}

export type RelatedRef = {
  blog?: string[];
  // weekly 已下架（2026-10-07）：内容归档、路由 308 → /blog，相关阅读不再解析它。
  projects?: string[];
  career?: string[];
};

export type TagCount = {
  tag: string;
  count: number;
  kinds: Record<ContentKind, number>;
};

function emptyKindCounts(): Record<ContentKind, number> {
  return {
    blog: 0,
    diary: 0,
    weekly: 0,
    projects: 0,
    career: 0,
    learning: 0,
    "book-index": 0,
    "book-note": 0,
    "course-index": 0,
    "course-note": 0,
    skills: 0,
    gallery: 0,
  };
}

export async function getAllTags(): Promise<TagCount[]> {
  const [blog, career, notePosts] = await Promise.all([
    getBlogPosts(),
    getCareerPosts(),
    readAllNoteGroups(),
  ]);
  const {
    learning: learningPosts,
    bookIndex: bookIndexPosts,
    bookNote: bookNotePosts,
    courseIndex: courseIndexPosts,
    courseNote: courseNotePosts,
  } = notePosts;

  const counts = new Map<string, TagCount>();

  function bump(tag: string, kind: ContentKind) {
    let entry = counts.get(tag);
    if (!entry) {
      entry = { tag, count: 0, kinds: emptyKindCounts() };
      counts.set(tag, entry);
    }
    entry.count += 1;
    entry.kinds[kind] += 1;
  }

  for (const post of blog) for (const tag of post.tags) bump(tag, "blog");
  for (const post of career) for (const tag of post.tags ?? []) bump(tag, "career");
  for (const post of bookIndexPosts) for (const tag of post.tags) bump(tag, "book-index");
  for (const post of bookNotePosts) for (const tag of post.tags) bump(tag, "book-note");
  for (const post of courseIndexPosts) for (const tag of post.tags) bump(tag, "course-index");
  for (const post of courseNotePosts) for (const tag of post.tags) bump(tag, "course-note");
  for (const post of learningPosts) for (const tag of post.tags) bump(tag, "learning");

  return [...counts.values()].toSorted((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.tag.localeCompare(b.tag);
  });
}

export type ResolvedRelated = {
  kind: "blog" | "projects" | "career";
  slug: string;
  title: string;
};

type RelatedCollectionKind = ResolvedRelated["kind"];

function buildTitleMap<T extends { slug: string; title: string }>(items: T[]) {
  return new Map(items.map((item) => [item.slug, item.title]));
}

export async function getRelatedTitles(
  map: RelatedRef | undefined,
): Promise<ResolvedRelated[]> {
  if (!map) {
    return [];
  }

  const kinds: RelatedCollectionKind[] = ["blog", "projects", "career"];

  const [blogItems, projectItems, careerItems] = await Promise.all([
    getBlogPosts(),
    getProjectPosts(),
    getCareerPosts(),
  ]);

  const titleMaps: Record<RelatedCollectionKind, Map<string, string>> = {
    blog: buildTitleMap(blogItems),
    projects: buildTitleMap(projectItems),
    career: buildTitleMap(careerItems),
  };

  const resolved: ResolvedRelated[] = [];
  for (const kind of kinds) {
    const slugs = map[kind] ?? [];
    const titleMap = titleMaps[kind];
    for (const slug of slugs) {
      const title = titleMap.get(slug);
      if (title === undefined) {
        continue; // silently skip missing slugs (drafts / typos / archived)
      }
      resolved.push({ kind, slug, title });
    }
  }
  return resolved;
}
