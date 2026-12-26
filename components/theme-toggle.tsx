"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { useThemeMode } from "@/app/providers";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.2 14.2A8.4 8.4 0 0 1 9.8 3.8a8.4 8.4 0 1 0 10.4 10.4Z" />
    </svg>
  );
}

export function ThemeToggle() {
  const { mode, toggle } = useThemeMode();
  const label = mode === "dark" ? "切换到亮色模式" : "切换到暗色模式";
  return (
    <IconButton
      className="theme-toggle"
      label={label}
      tooltip={label}
      variant="ghost"
      size="sm"
      icon={mode === "dark" ? <SunIcon /> : <MoonIcon />}
      onClick={toggle}
    />
  );
}
