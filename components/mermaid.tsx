"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Mermaid as MermaidInstance } from "mermaid";

type MermaidChart = MermaidInstance;
type MermaidProps = {
  chart?: string;
};

let mermaidSingleton: MermaidChart | null = null;
let mermaidInitPromise: Promise<MermaidChart> | null = null;

async function getMermaid(): Promise<MermaidChart> {
  if (mermaidSingleton) return mermaidSingleton;
  if (!mermaidInitPromise) {
    mermaidInitPromise = (async () => {
      const mod = await import("mermaid");
      const instance = mod.default;
      instance.initialize({
        startOnLoad: false,
        theme: "default",
        securityLevel: "strict",
        fontFamily: "inherit",
      });
      mermaidSingleton = instance;
      return instance;
    })();
  }
  return mermaidInitPromise;
}

/**
 * 让图表按「够不够装得下」决定缩放还是横滚。
 *
 * 背景：mermaid 输出的是 <svg width="100%" viewBox="0 0 <自然宽> <高>">。
 * 那个 "100%" 是「缩放到容器宽」，所以 CSS 里的 width/max-width: auto 都斗不过它。
 * 后果：实测最宽的一张 viewBox 宽 2414px，在 375px 屏上被压成 315px，
 * 节点字号从 16px 缩到 2px，等于不可读。
 *
 * 做法：在这里按 viewBox 的固有宽与容器宽度比，给 SVG 打两种标记之一：
 *   - data-fit="1"      自然宽 ≤ 容器宽 × 1.1  → 等比缩放到 100%，不留滚动条
 *   - data-natural="1"  装不下                  → 钉成固有尺寸，由容器横滚
 * 判定用的是 CSS 像素，与设备无关，所以同一张图在桌面能完整显示、在手机上横滚。
 */
const FIT_TOLERANCE = 1.1;

function normalizeSvgSize(svg: string, containerWidth: number): string {
  const match = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!match) return svg;
  const naturalWidth = Number.parseFloat(match[1]);
  const naturalHeight = Number.parseFloat(match[2]);
  if (!Number.isFinite(naturalWidth) || naturalWidth <= 0) return svg;

  const fits = containerWidth > 0 && naturalWidth <= containerWidth * FIT_TOLERANCE;
  if (fits) {
    return svg.replace("<svg", '<svg data-fit="1"');
  }

  return svg.replace(/<svg([^>]*)>/, (_full, attrs: string) => {
    const cleaned = attrs
      .replace(/\s+width="[^"]*"/g, "")
      .replace(/\s+height="[^"]*"/g, "")
      .replace(/\s+style="[^"]*"/g, "");
    return `<svg${cleaned} width="${naturalWidth}" height="${naturalHeight}" data-natural="1">`;
  });
}

export function Mermaid({ chart }: MermaidProps) {
  const definition = (chart ?? "").trim();
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rawSvg, setRawSvg] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [shouldRender, setShouldRender] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !definition || shouldRender) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [definition, shouldRender]);

  useEffect(() => {
    if (!definition || !shouldRender) return;
    let cancelled = false;
    let requestId = 0;

    (async () => {
      const currentId = ++requestId;
      try {
        const mermaid = await getMermaid();
        const id = `mermaid-${Math.random().toString(36).slice(2, 9)}`;
        const { svg } = await mermaid.render(id, definition);
        if (cancelled || currentId !== requestId) return;
        setRawSvg(svg);
        setSvg(svg);
        setError(null);
      } catch (err) {
        if (cancelled || currentId !== requestId) return;
        setError(err instanceof Error ? err.message : String(err));
        setSvg(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [definition, shouldRender]);

  // 测量可用的内容宽度：容器 padding 之外的真实空间。
  // 用 useLayoutEffect + 父级宽度，避开首帧 clientWidth 为 0 的问题。
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const parentWidth = el.parentElement?.clientWidth ?? 0;
      const styles = getComputedStyle(el);
      const pad = parseFloat(styles.paddingLeft || "0") + parseFloat(styles.paddingRight || "0");
      const available = Math.min(el.clientWidth, parentWidth) - pad;
      if (available > 0) setContainerWidth(available);
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const observer = new ResizeObserver(measure);
    if (el.parentElement) observer.observe(el.parentElement);
    observer.observe(el);
    return () => observer.disconnect();
  }, [definition, rawSvg]);

  // 按容器宽度把原始 SVG 定型：装得下就缩放，装不下就横滚
  const sizedSvg = useMemo(
    () => (rawSvg ? normalizeSvgSize(rawSvg, containerWidth) : null),
    [rawSvg, containerWidth],
  );

  if (!definition) return null;

  if (error) {
    return (
      <pre className="mermaid-error">
        <code>{definition}</code>
        <span className="mermaid-error-message">{error}</span>
      </pre>
    );
  }

  if (svg) {
    return (
      <div
        ref={containerRef}
        className="mermaid"
        tabIndex={0}
        role="region"
        aria-label="流程图，可横向滚动查看完整内容"
        dangerouslySetInnerHTML={{ __html: sizedSvg ?? svg }}
      />
    );
  }

  return (
    <div ref={containerRef} className="mermaid mermaid-loading">
      <p className="mdx-diagram-fallback">
        图表加载后显示；未启用 JavaScript 时可阅读下方流程源码。
      </p>
      <pre>
        <code>{definition}</code>
      </pre>
    </div>
  );
}
