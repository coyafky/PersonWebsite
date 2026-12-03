"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { triggerSearch } from "@/lib/search-events";

/**
 * H01 — Header / Navigation
 *
 * 规格要求：主位 5 项（Writing / Learn / Projects / Lab / About），
 * Gallery、Tools、Timeline 退到次级导航但保持可达；不造 404；
 * 手机端折叠菜单含完整导航、搜索、Esc 与焦点管理，360px 不横向溢出。
 *
 * 路由映射（全部指向真实存在的路由）：
 *   Writing → /blog   Learn → /notes   Projects → /projects
 *   Lab → /skills     About → /about
 */
const primaryNav = [
  { href: "/blog", label: "写作" },
  { href: "/notes", label: "笔记" },
  { href: "/projects", label: "项目" },
  { href: "/skills", label: "实验室" },
  { href: "/about", label: "关于" },
];

/** 次级入口：主位放不下，但在菜单/页脚必须可达。 */
const secondaryNav = [
  { href: "/research", label: "研究" },
  { href: "/gallery", label: "视觉作品" },
  { href: "/tools", label: "工具" },
  { href: "/timeline", label: "时间线" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Esc 关闭并把焦点还给触发按钮 —— 规格 H01 的焦点管理要求。
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    // 菜单打开时把焦点移入第一个链接
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a className="skip-link" href="#main-content">
        跳转到正文
      </a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Coya 冯科雅，首页">
          <Image
            src="/logo-mark-512.png"
            alt=""
            width={34}
            height={34}
            priority
            className="brand-mark"
          />
          <span>
            COYA<span className="brand-divider"> / </span>
            <span className="brand-descriptor">AI &amp; BUSINESS</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          {primaryNav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={isActive(href) ? "active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-actions">
          <button
            className="search-trigger"
            onClick={triggerSearch}
            aria-label="搜索全站（⌘K 或 Ctrl+K）"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
          <a className="nav-contact" href="mailto:coya20020824@gmail.com">
            联系我 <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav-panel"
            aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </header>

      {/* 折叠面板：桌面端隐藏，移动/窄屏可见 */}
      <div
        id="site-nav-panel"
        ref={panelRef}
        className={`nav-panel${open ? " is-open" : ""}`}
        hidden={!open}
        onClick={(event) => {
          // 点到链接就收起，避免导航后菜单悬空。
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav aria-label="完整导航">
          <p className="nav-panel-heading">主要</p>
          <ul>
            {primaryNav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={isActive(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="nav-panel-heading">更多</p>
          <ul>
            {secondaryNav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={isActive(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href="mailto:coya20020824@gmail.com">联系我</a>
            </li>
            <li>
              <a
                href="https://github.com/coyafky/PersonWebsite"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
