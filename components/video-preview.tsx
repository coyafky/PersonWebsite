"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * VideoPreview —— 文章开头的视频预览模块。
 *
 * 三种形态，按「仓库里有没有这份视频」自动选：
 *
 *   1. 有 src + poster：封面 + 播放键，点击后才挂载 <video>。
 *      文章首屏不下载整段视频，滚动时也不停顿。
 *   2. 有 poster、没有 src（默认推荐）：封面就是指向原视频的外链。
 *      **视频不进仓库**，省掉几十 MB 的 git 历史与每次部署流量。
 *   3. 都没有：不渲染封面，只出图注。这种情况基本应该改用 LinkPreview。
 *
 * 封面与视频路径必须是仓库内真实存在的根相对路径，由 MDX 检查器统一校验。
 */
export function VideoPreview({
  src,
  alt,
  poster,
  title,
  duration,
  href,
  source,
}: {
  /** 仓库内的本地视频。省略即退化为「封面 + 外链」。 */
  src?: string;
  alt: string;
  poster?: string;
  title: string;
  duration?: string;
  /** 没有本地视频时的跳转地址，通常是原视频页面。 */
  href?: string;
  /** 来源标注，例如「哔哩哔哩 · 海盗CG」。 */
  source?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    // 等 React 把 <video> 挂上去再播放，避免 ref 还是 null
    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      el.play().catch(() => {
        // 自动播放被浏览器策略拦下时，保留原生控件让用户自己点
      });
    });
  }

  const cover = poster ? (
    <Image
      src={poster}
      alt={alt}
      width={1280}
      height={720}
      sizes="(max-width: 820px) 100vw, 720px"
      priority
    />
  ) : null;

  const playBadge = (
    <>
      <span className="video-preview-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      {duration ? (
        <span className="video-preview-duration">{duration}</span>
      ) : null}
    </>
  );

  let stage;
  if (started && src) {
    stage = (
      <video
        ref={videoRef}
        className="video-preview-player"
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
      />
    );
  } else if (src) {
    // 有本地视频：按钮负责挂载播放器
    stage = (
      <button
        type="button"
        className="video-preview-cover"
        onClick={start}
        aria-label={`播放视频：${title}`}
      >
        {cover}
        {playBadge}
      </button>
    );
  } else if (href) {
    // 没有本地视频：封面直接指向原视频
    stage = (
      <a
        className="video-preview-cover"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`在原站观看：${title}`}
      >
        {cover}
        {playBadge}
      </a>
    );
  } else {
    stage = <div className="video-preview-cover">{cover}</div>;
  }

  return (
    <figure className="video-preview">
      <div className="video-preview-stage">{stage}</div>

      <figcaption className="video-preview-meta">
        <span className="video-preview-title">{title}</span>
        {source ? <span className="video-preview-source">{source}</span> : null}
        {!src && href ? (
          <a
            className="video-preview-outbound"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            在原站观看 →
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
