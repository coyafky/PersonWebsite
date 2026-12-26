/**
 * 链接白名单：只放行站内路径、http/https 与 mailto。
 * 其它协议（javascript:、data: 等）一律丢弃，避免 CMS 数据注入。
 */
export function safeHref(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  if (!value) return null;

  // 站内绝对路径，拒绝协议相对 URL（//evil.example）
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const parsed = new URL(value);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return value;
    }
  } catch {
    return null;
  }

  return null;
}

export function safeTarget(newTab: boolean | null | undefined): { target?: "_blank"; rel?: "noopener noreferrer" } {
  return newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
