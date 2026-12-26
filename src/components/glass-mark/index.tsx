"use client";

import { useEffect, useRef } from "react";
import type { SceneName } from "./render";

/** The CloudStach logo in glass, behind the text of the section it is placed in. */
export function GlassMark({ scene }: { scene: SceneName }) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let left = false;
    const start = async () => {
      // Loaded separately so the page is readable before any of this arrives.
      const { renderMark } = await import("./render");
      const node = holder.current;
      const section = node?.closest("section");
      if (left || !node || !section) return;
      stop = await renderMark(section, node, scene, () => left);
    };
    void start();
    return () => {
      left = true;
      stop?.();
    };
  }, [scene]);

  return <div ref={holder} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
