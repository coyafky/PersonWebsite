"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Button } from "@astryxdesign/core/Button";
import { Link } from "@astryxdesign/core/Link";
import { triggerSearch } from "@/lib/search-events";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * H01 — Header / Navigation
 *
 * 主位 7 项（写作 / 外贸专栏 / 专栏 / Skills / 视觉作品 / 项目 / 工具）；
 * Daily Log、YouTube、研究、时间线、标签退到次级导航但保持可达。
 * Astryx 提供按钮、图标、链接语义；保留原测试与可访问性所需的类名。
 */
const primaryNav = [
  { href: "/blog", label: "写作" },
  { href: "/international-trade", label: "外贸专栏" },
  { href: "/columns", label: "专栏" },
  { href: "/skills", label: "Skills" },
  { href: "/gallery", label: "视觉作品" },
  { href: "/projects", label: "项目" },
  { href: "/tools", label: "工具" },
];

const secondaryNav = [
  { href: "/daily-log", label: "Daily Log" },
  { href: "/facebook-marketing", label: "Facebook 海外营销" },
  { href: "/youtube", label: "YouTube 学习笔记" },
  { href: "/research", label: "研究" },
  { href: "/timeline", label: "时间线" },
  { href: "/tags", label: "标签索引" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
        <Link
          className="brand"
          href="/"
          label="Coya 冯科雅，首页"
          color="inherit"
          type="inherit"
        >
          <Image
            src="/logo-mark-512.png"
            alt=""
            width={34}
            height={34}
            priority
            className="brand-mark"
          />
          <span>COYA</span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          {primaryNav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              type="inherit"
              color="inherit"
              className={isActive(href) ? "active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-actions">
          <IconButton
            className="search-trigger"
            label="搜索全站（⌘K 或 Ctrl+K）"
            variant="ghost"
            size="sm"
            icon={<Icon icon="search" size="sm" />}
            onClick={triggerSearch}
          />
          <ThemeToggle />
          <Button
            className="nav-contact"
            href="mailto:coya20020824@gmail.com"
            label="联系我"
            variant="primary"
            size="sm"
            endContent={<span aria-hidden="true">↗</span>}
          />
          <IconButton
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            label={open ? "关闭导航菜单" : "打开导航菜单"}
            variant="ghost"
            size="sm"
            aria-expanded={open}
            aria-controls="site-nav-panel"
            icon={<Icon icon={open ? "close" : "menu"} size="sm" />}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
      </header>

      <div
        id="site-nav-panel"
        ref={panelRef}
        className={`nav-panel${open ? " is-open" : ""}`}
        hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav aria-label="完整导航">
          <p className="nav-panel-heading">主要</p>
          <ul>
            {primaryNav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  type="inherit"
                  color="inherit"
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="nav-panel-heading">更多</p>
          <ul>
            {secondaryNav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  type="inherit"
                  color="inherit"
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="mailto:coya20020824@gmail.com" type="inherit" color="inherit">
                联系我
              </Link>
            </li>
            <li>
              <Link
                href="https://github.com/coyafky/PersonWebsite"
                type="inherit"
                color="inherit"
                isExternalLink
                newTabLabel="（在新标签页打开）"
              >
                GitHub ↗
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
