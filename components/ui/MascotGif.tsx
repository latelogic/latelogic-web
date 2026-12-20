"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** play-once GIF with the eye animation */
  gif: string;
  /** still final frame, used when the visitor prefers reduced motion */
  still: string;
  size: number;
  /** GIF length in ms; a hover during playback doesn't restart it */
  durationMs: number;
  className?: string;
};

/**
 * Hero mascot. The GIF plays once on load; hovering (or tapping) replays it.
 * A GIF only restarts when it gets a new URL, so each replay points the image
 * at a fresh object URL of the same downloaded file: no new network request.
 */
export function MascotGif({ gif, still, size, durationMs, className = "" }: Props) {
  const img = useRef<HTMLImageElement>(null);
  const blob = useRef<Blob | null>(null);
  const url = useRef<string | null>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = performance.now();
    return () => {
      if (url.current) URL.revokeObjectURL(url.current);
    };
  }, []);

  async function replay() {
    const el = img.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (performance.now() - startedAt.current < durationMs) return;
    startedAt.current = performance.now();
    try {
      blob.current ??= await (await fetch(gif)).blob();
      const next = URL.createObjectURL(blob.current);
      const pre = new Image();
      pre.src = next;
      await pre.decode().catch(() => {});
      el.src = next;
      startedAt.current = performance.now();
      if (url.current) URL.revokeObjectURL(url.current);
      url.current = next;
    } catch {
      startedAt.current = 0;
    }
  }

  return (
    <picture>
      <source srcSet={still} media="(prefers-reduced-motion: reduce)" />
      <img
        ref={img}
        src={gif}
        alt=""
        width={size}
        height={size}
        onPointerEnter={replay}
        className={`pointer-events-auto ${className}`}
        style={{ width: size }}
      />
    </picture>
  );
}
