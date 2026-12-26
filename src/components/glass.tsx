"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { bendLight } from "@/lib/lens";

/**
 * A glass panel. Every browser gets frosted glass; Chromium, which can run SVG
 * filters on what is behind an element, also gets light bending at the rim.
 */
export function Glass({
  as: Tag = "div",
  bezel = 30,
  bend = 60,
  blur = 5,
  dark = false,
  className = "",
  style,
  children,
}: {
  as?: "div" | "span";
  /** Width of the curved rim, in pixels. */
  bezel?: number;
  /** How far the rim bends what is behind it, in pixels. */
  bend?: number;
  blur?: number;
  /** Dark glass with light text, whatever the sky behind it. */
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (ref.current) return bendLight(ref.current, { bezel, bend, blur });
  }, [bezel, bend, blur]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      data-dark={dark || undefined}
      className={`glass ${dark ? "night" : ""} ${className}`}
      style={{ "--blur": `${blur + 6}px`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
