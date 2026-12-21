import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  bookIndexSchema,
  bookNoteSchema,
  courseIndexSchema,
  courseNoteSchema,
  learningSchema,
  type BookIndexPost,
  type BookNotePost,
  type CareerPost,
  type ContentKind,
  type CourseIndexPost,
  type CourseNotePost,
  type DiaryPost,
  type LearningPost,
  type WeeklyPost,
} from "../../lib/content/schemas.ts";
import {
  CONTENT_ROOT,
  SUPPORTED_EXTENSIONS,
  assertUniqueSlugs,
  byCourseReadingOrder,
  byNewestDate,
  decodeSlug,
  fileExists,
  formatValidationError,
  getContentCollection,
  publishedOnly,
  statusProbeSchema,
  toSlug,
} from "../../lib/content/reader.ts";

function isArticleSlug(slug: string) {
  return !slug.startsWith("_");
}

export type PaginatedPosts<T> = {
  posts: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export async function getDiaryPosts(includeDrafts = false): Promise<DiaryPost[]> {
  const items = await getContentCollection("diary", includeDrafts);
  return items.filter((item): item is DiaryPost => item.kind === "diary");
}

export async function getDiaryPostsPaginated(
  includeDrafts = false,
  opts?: { page?: number; pageSize?: number },
): Promise<PaginatedPosts<DiaryPost>> {
  const page = opts?.page ?? 1;
  const pageSize = opts?.pageSize ?? 28;
  const allPosts = await getDiaryPosts(includeDrafts);
  const total = allPosts.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedPage = Math.min(page, totalPages);
  const start = (clampedPage - 1) * pageSize;
  const posts = allPosts.slice(start, start + pageSize);

  return { posts, total, page: clampedPage, pageSize, totalPages };
}

/** 按月归档，用于日记列表页的分组展示 */
export async function getDiaryArchive(): Promise<
  { month: string; count: number; entries: DiaryPost[] }[]
> {
  const posts = await getDiaryPosts();
  const byMonth = new Map<string, DiaryPost[]>();

  for (const post of posts) {
    const month = post.date.slice(0, 7);
    const bucket = byMonth.get(month);
    if (bucket) {
      bucket.push(post);
    } else {
      byMonth.set(month, [post]);
    }
  }

  return [...byMonth.entries()]
    .toSorted((a, b) => b[0].localeCompare(a[0]))
    .map(([month, entries]) => ({ month, count: entries.length, entries }));
}

export async function getWeeklyPosts(includeDrafts = false): Promise<WeeklyPost[]> {
  const items = await getContentCollection("weekly", includeDrafts);
  return items.filter((item): item is WeeklyPost => item.kind === "weekly");
}

export async function getCareerPosts(includeDrafts = false): Promise<CareerPost[]> {
  const items = await getContentCollection("career", includeDrafts);
  return items.filter((item): item is CareerPost => item.kind === "career");
}

/** 内容模块（`/notes`）下的三种集合形态。URL 是扁平的 `/notes/<collection>`，不带 kind。 */
export type NoteKind = "topic" | "book" | "course";

export const NOTE_KINDS = ["topic", "book", "course"] as const satisfies readonly NoteKind[];

/**
 * 集合简介页（`_index.md`）/ 集合内笔记的联合类型。
 *
 * topic（原 learning）的 index 与文章共用 `learningSchema`，所以两边都是 LearningPost。
 */
export type NoteIndexPost = LearningPost | BookIndexPost | CourseIndexPost;
export type NotePost = LearningPost | BookNotePost | CourseNotePost;

type NoteKindConfig = {
  /** 集合根目录：content/notes/<directory>/<collection>/ */
  directory: string;
  indexSchema: z.ZodType;
  noteSchema: z.ZodType;
  indexKind: ContentKind;
  noteKind: ContentKind;
  /**
   * 集合归属字段名。book/course 的 frontmatter 不带 `book:`/`course:`
   * （老实现由 reader 注入）；topic（原 learning）的 frontmatter 自带 `topic:`，
   * 老实现不注入 —— 这里保持不注入，语义与迁移前一致。
   */
  collectionField?: "book" | "course";
};

/**
 * 一张配置表取代原来 12 个平行函数（3 套 × 4 个）。
 *
 * ⚠️ `topic` 那一行的 schema / kind 是照 `getLearningTopicIndex` + `readLearningTopic`
 * 的原样抄的：原 learning 的 `_index.md` 与文章都走
 * `readCollection("learning", topic)` → `schemaByKind.learning`，
 * index 与 note 的 kind 都是 `learning`（learningSchema 自带 `topic` 字段）。
 */
const NOTE_KIND_CONFIG: Record<NoteKind, NoteKindConfig> = {
  topic: {
    directory: "topic",
    indexSchema: learningSchema,
    noteSchema: learningSchema,
    indexKind: "learning",
    noteKind: "learning",
  },
  book: {
    directory: "book",
    indexSchema: bookIndexSchema,
    noteSchema: bookNoteSchema,
    indexKind: "book-index",
    noteKind: "book-note",
    collectionField: "book",
  },
  course: {
    directory: "course",
    indexSchema: courseIndexSchema,
    noteSchema: courseNoteSchema,
    indexKind: "course-index",
    noteKind: "course-note",
    collectionField: "course",
  },
};

const NOTE_ROOT = path.join(CONTENT_ROOT, "notes");

export type NoteCollectionSummary = {
  kind: NoteKind;
  /** 集合 id —— 也是 URL 里那一段。 */
  collection: string;
  title: string;
  summary: string;
  noteCount: number;
  /** book 特有 */
  author?: string;
  genre?: string;
  /** course 特有 */
  platform?: string;
  instructor?: string;
};

/**
 * 读一个集合目录下的全部条目（含 `_index.md`），**不按 status 过滤** ——
 * 老 `readBookTopic` / `readCourseTopic` 把 `publishedOnly` 放在函数内部，
 * 这里统一提到各 getter 里，省得 index 与 note 想要不同过滤时又得复制一遍。
 */
async function readNoteCollection(kind: NoteKind, collection: string): Promise<NotePost[]> {
  const config = NOTE_KIND_CONFIG[kind];
  const directory = path.join(NOTE_ROOT, config.directory, collection);

  if (!(await fileExists(directory))) {
    return [];
  }

  const entries = await fs.readdir(directory, { withFileTypes: true });

  const items = await Promise.all(
    entries
      .filter((entry) => entry.isFile())
      .filter((entry) => SUPPORTED_EXTENSIONS.has(path.extname(entry.name)))
      .map(async (entry) => {
        const filePath = path.join(directory, entry.name);
        const raw = await fs.readFile(filePath, "utf8");
        const parsed = matter(raw);
        const slug = toSlug(entry.name);
        const extension = path.extname(entry.name) as ".md" | ".mdx";
        const statusProbe = statusProbeSchema.safeParse(parsed.data);
        const status = statusProbe.success ? statusProbe.data.status : "draft";

        const isIndex = slug === "_index";
        const schema = isIndex ? config.indexSchema : config.noteSchema;
        const contentKind = isIndex ? config.indexKind : config.noteKind;

        const result = schema.safeParse({
          ...parsed.data,
          kind: contentKind,
          ...(config.collectionField ? { [config.collectionField]: collection } : {}),
          slug,
          filePath,
          extension,
          body: parsed.content.trim(),
        });

        if (!result.success) {
          if (status === "published") {
            throw new Error(formatValidationError(contentKind, slug, result.error));
          }
          console.warn(formatValidationError(contentKind, slug, result.error));
          return null;
        }

        return result.data as NotePost;
      }),
  );

  const allItems = items.filter((item): item is NotePost => item !== null);
  assertUniqueSlugs(allItems, config.noteKind);

  return allItems;
}

/**
 * 集合简介页（`_index.md`）。
 *
 * ⚠️ 与老实现有意不同：这里**不按 published 过滤 index**。
 * 理由：`/notes` 要列出全部 15 个集合（含整集归档的 skeptics-guide），
 * 而「这个集合存在」由目录 + `_index.md` 决定，不由 index 的 status 决定 ——
 * 过滤 published 会让归档过 index 的集合从列表里消失、详情页 404，
 * 等于列表里挂一条死链。笔记本身仍只出 published（见 getNoteCollectionNotes）。
 */
export async function getNoteCollectionIndex(
  kind: NoteKind,
  collection: string,
): Promise<NoteIndexPost | null> {
  const config = NOTE_KIND_CONFIG[kind];
  const items = await readNoteCollection(kind, collection);
  return (
    (items.find(
      (item) => item.kind === config.indexKind && item.slug === "_index",
    ) as NoteIndexPost | undefined) ?? null
  );
}

export async function getNoteCollectionNotes(
  kind: NoteKind,
  collection: string,
  includeDrafts = false,
): Promise<NotePost[]> {
  const config = NOTE_KIND_CONFIG[kind];
  const items = await readNoteCollection(kind, collection);
  const notes = items.filter(
    (item): item is NotePost => item.kind === config.noteKind && isArticleSlug(item.slug),
  );
  const visible = includeDrafts ? notes : publishedOnly(notes);
  // 课程按讲次（readingOrder）排，其余集合保持原来的日期倒序。
  return kind === "course" ? byCourseReadingOrder(visible) : byNewestDate(visible);
}

export async function getNoteBySlug(
  kind: NoteKind,
  collection: string,
  slug: string,
): Promise<NotePost | null> {
  const config = NOTE_KIND_CONFIG[kind];
  // 与老 getBookNoteBySlug / getLearningPostBySlug 一致：单篇只出 published。
  const items = publishedOnly(await readNoteCollection(kind, collection));
  const decoded = decodeSlug(slug);
  return (
    (items.find(
      (item) => item.kind === config.noteKind && item.slug === decoded,
    ) as NotePost | undefined) ?? null
  );
}

async function listNoteCollections(kind: NoteKind): Promise<NoteCollectionSummary[]> {
  const config = NOTE_KIND_CONFIG[kind];
  const root = path.join(NOTE_ROOT, config.directory);

  if (!(await fileExists(root))) {
    return [];
  }

  const entries = await fs.readdir(root, { withFileTypes: true });
  const collectionDirs = entries.filter((entry) => entry.isDirectory());

  const summaries = await Promise.all(
    collectionDirs.map(async (entry) => {
      const collection = entry.name;
      const [indexPost, notes] = await Promise.all([
        getNoteCollectionIndex(kind, collection),
        getNoteCollectionNotes(kind, collection),
      ]);

      if (!indexPost) {
        return null;
      }

      const base = {
        kind,
        collection,
        title: indexPost.title,
        summary: indexPost.summary,
        noteCount: notes.length,
      };

      if (kind === "book") {
        const post = indexPost as BookIndexPost;
        return { ...base, author: post.author, genre: post.genre } satisfies NoteCollectionSummary;
      }

      if (kind === "course") {
        const post = indexPost as CourseIndexPost;
        return {
          ...base,
          platform: post.platform,
          instructor: post.instructor,
        } satisfies NoteCollectionSummary;
      }

      return base satisfies NoteCollectionSummary;
    }),
  );

  return summaries.filter((item): item is NoteCollectionSummary => item !== null);
}

/**
 * 列出集合（可限定 kind）。排序语义与迁移前一致：按 title 升序
 * （原来三个集合列表函数——learning / book / course 各一个——都是 title 排序）。
 * 额外的 kind / collection 只是 tie-breaker —— 原来并列时的顺序由 readdir
 * 决定（不稳定），这里钉死成确定性顺序。
 */
export async function getNoteCollections(kind?: NoteKind): Promise<NoteCollectionSummary[]> {
  const kinds: readonly NoteKind[] = kind ? [kind] : NOTE_KINDS;
  const groups = await Promise.all(kinds.map((k) => listNoteCollections(k)));

  return groups
    .flat()
    .toSorted(
      (a, b) =>
        a.title.localeCompare(b.title) ||
        a.kind.localeCompare(b.kind) ||
        a.collection.localeCompare(b.collection),
    );
}

/**
 * 按集合 id 反查（扁平 URL `/notes/<collection>` 不带 kind，需要反查）。
 *
 * ⚠️ 同一个 id 同时出现在多个 kind 的目录下时**抛错**，而不是静默取第一个 ——
 * 静默会让 URL 指向哪个集合取决于遍历顺序，是查不出来的沉默错误。
 * （当前数据没有这种冲突，这是给未来上的闸。）
 */
export async function findNoteCollection(
  collection: string,
): Promise<NoteCollectionSummary | null> {
  const found: NoteKind[] = [];

  for (const kind of NOTE_KINDS) {
    const dir = path.join(NOTE_ROOT, NOTE_KIND_CONFIG[kind].directory, collection);
    if (await fileExists(dir)) {
      found.push(kind);
    }
  }

  if (found.length > 1) {
    throw new Error(
      `Ambiguous note collection "${collection}": found under kinds ${found.join(", ")}. ` +
        "Collection ids must be unique across topic/book/course.",
    );
  }

  if (found.length === 0) {
    return null;
  }

  const summaries = await listNoteCollections(found[0]);
  return summaries.find((item) => item.collection === collection) ?? null;
}

/**
 * 把 `/notes` 下所有集合的 index / note 全量拉一遍，按**老函数的口径**分组：
 *   - learning —— 只算文章（老的文章 getter 会过滤 isArticleSlug，index 不算），
 *   - bookIndex / bookNote / courseIndex / courseNote —— index 与文章都算。
 *
 * 这个不对称是迁移前就有的，这里照搬而不是顺手统一 —— `getContentByTag` /
 * `getAllTags` 的统计口径属于「既有行为」，改它会让 /tags 上冒出新标签页。
 * 两处共用，省得再各写一遍。
 */
export async function readAllNoteGroups() {
  const collections = await getNoteCollections();
  const [indexPosts, notePosts] = await Promise.all([
    Promise.all(collections.map((c) => getNoteCollectionIndex(c.kind, c.collection))),
    Promise.all(collections.map((c) => getNoteCollectionNotes(c.kind, c.collection))),
  ]);

  const indexes = indexPosts.filter((p): p is NoteIndexPost => p !== null);
  const notes = notePosts.flat();

  return {
    learning: notes.filter((p): p is LearningPost => p.kind === "learning"),
    bookIndex: indexes.filter((p): p is BookIndexPost => p.kind === "book-index"),
    bookNote: notes.filter((p): p is BookNotePost => p.kind === "book-note"),
    courseIndex: indexes.filter((p): p is CourseIndexPost => p.kind === "course-index"),
    courseNote: notes.filter((p): p is CourseNotePost => p.kind === "course-note"),
  };
}

