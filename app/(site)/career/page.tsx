import { permanentRedirect } from "next/navigation";

/**
 * /career → /（2026-12-13）。
 *
 * 原来指向 /about，但 /about 已退场。这里同步改成 308 到首页，
 * 避免出现 /career → /about → / 的二段跳。
 */
export default function CareerRedirect() {
  permanentRedirect("/");
}
