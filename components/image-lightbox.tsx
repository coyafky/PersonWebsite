"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "@astryxdesign/core/Button";
import type { ReactNode } from "react";

const subscribe = () => () => {};

type LightboxProps = { src: string; alt: string; children: ReactNode };

export function ImageLightbox({ src, alt, children }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const labelId = useId();
  const [open, setOpen] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const hasLink = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === "a",
  );
  const openDialog = () => setOpen(true);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <>
      <span
        className="lightbox-trigger"
        role={hasLink ? undefined : "button"}
        tabIndex={hasLink ? undefined : 0}
        aria-label={hasLink ? undefined : `放大图片：${alt}`}
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          openDialog();
        }}
        onKeyDown={(event) => {
          if (!hasLink && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openDialog();
          }
        }}
      >
        {children}
      </span>
      {hydrated &&
        createPortal(
          <dialog
            className="mdx-lightbox"
            ref={dialog}
            aria-labelledby={labelId}
            onClose={() => setOpen(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) dialog.current?.close();
            }}
          >
            <Button
              className="mdx-lightbox-close"
              type="button"
              variant="secondary"
              size="sm"
              label="关闭图片"
              onClick={() => dialog.current?.close()}
            />
            {open ? (
              // eslint-disable-next-line @next/next/no-img-element -- original image for full-size inspection.
              <img src={src} alt={alt} className="lightbox-image" />
            ) : null}
            <p id={labelId}>{alt}</p>
          </dialog>,
          document.body,
        )}
    </>
  );
}
