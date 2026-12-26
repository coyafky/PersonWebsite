"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";

type ShareButtonsProps = {
  title: string;
  url: string;
};

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API not available
    }
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="share-buttons">
      <Button
        className="share-btn"
        variant="secondary"
        size="sm"
        label={copied ? "Copied" : "Copy Link"}
        aria-label="Copy link"
        onClick={handleCopy}
      />
      <Button
        className="share-btn"
        variant="secondary"
        size="sm"
        label="Share on X"
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
      />
    </div>
  );
}
