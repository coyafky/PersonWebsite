import { permanentRedirect } from "next/navigation";

/**
 * /notes/[collection] 已收敛为 /columns（2026-12-13）。
 *
 * 保留这个动态段做 308，而不是删掉整个目录：旧笔记集合 URL
 * （例如 /notes/gpt-image-2）可能有外部引用与搜索索引残留，
 * 308 会把权重交给专栏索引，删目录则直接 404。
 */
export default function NoteCollectionRedirect() {
  permanentRedirect("/columns");
}
