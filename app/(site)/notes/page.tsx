import { permanentRedirect } from "next/navigation";

/**
 * /notes 已收敛为 /columns 专栏（2026-12-13）。
 *
 * 专栏 = 「某个标签下的博客聚合」。笔记是另一套标签体系（100 篇课程笔记
 * 各自带 tags），混进专栏会让「专栏」退化成全站标签页的别名，与本意不符。
 *
 * 笔记内容已整体归档（status: archived），不再单独可达。
 * 若日后恢复笔记模块，需同时补回：本文件、/notes/[collection]、
 * /notes/[collection]/[slug]，以及 reader 里对 notes 的扫描口径。
 */
export default function NotesRedirect() {
  permanentRedirect("/columns");
}
