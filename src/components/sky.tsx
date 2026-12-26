import type { CSSProperties, ReactNode } from "react";
import { clouds, type CloudLayer, type CloudName } from "@/art/clouds";
import styles from "./sky.module.css";

/** Colors for each hour are in globals.css. */
export type Hour =
  | "dawn"
  | "sunrise"
  | "morning"
  | "noon"
  | "afternoon"
  | "late"
  | "sunset"
  | "dusk"
  | "blue"
  | "night"
  | "haze";

const darkHours: Hour[] = ["dusk", "blue", "night"];
export const isDark = (hour: Hour) => darkHours.includes(hour);

const box = (layer: CloudLayer) => {
  const vars: Record<string, number> = {};
  for (const size of ["wide", "tall"] as const) {
    const [x, y, w, h] = layer[size].box;
    Object.assign(vars, {
      [`--${size}-x`]: x,
      [`--${size}-y`]: y,
      [`--${size}-w`]: w,
      [`--${size}-h`]: h,
    });
  }
  return vars as CSSProperties;
};

function Clouds({ layer, dim, theme = "" }: { layer: CloudLayer; dim?: boolean; theme?: string }) {
  return (
    <picture className={`${styles.clouds} ${dim ? styles.dim : ""} ${theme}`} style={box(layer)}>
      <source media="(width <= 760px)" srcSet={layer.tall.image.src} />
      {/* Lazy, so the browser only fetches the current theme's clouds. */}
      <img src={layer.wide.image.src} alt="" loading="lazy" decoding="async" data-clouds="" />
    </picture>
  );
}

/**
 * The sky behind a section or the footer. It blends into the hours before and
 * after it, so a page reads as one sky whatever the height of its sections.
 */
export function SkyBackdrop({
  hour,
  previous,
  next = hour,
  clouds: name,
}: {
  hour: Hour;
  previous?: Hour;
  next?: Hour;
  clouds?: CloudName;
}) {
  const layers = name && clouds[name];
  // After the same hour, the sky stays where that section left it.
  const top = previous === hour ? "end" : "top";
  return (
    <div className={styles.backdrop} aria-hidden="true" data-sky={name}>
      <div
        className={styles.sky}
        style={
          {
            "--prev": previous ? `var(--${previous}-end)` : `var(--${hour}-top)`,
            "--top": `var(--${hour}-${top})`,
            "--end": `var(--${hour}-end)`,
            "--next": next === hour ? `var(--${hour}-end)` : `var(--${next}-top)`,
            "--stars-prev": `var(--${previous ?? hour}-stars)`,
            "--stars": `var(--${hour}-stars)`,
            "--stars-next": `var(--${next}-stars)`,
          } as CSSProperties
        }
      />
      {layers && (
        <>
          <Clouds
            layer={layers.light}
            dim={hour === "blue" || hour === "night"}
            theme={layers.dark && "dark:hidden"}
          />
          {layers.dark && <Clouds layer={layers.dark} dim theme="hidden dark:block" />}
        </>
      )}
    </div>
  );
}

export function SkySection({
  hour,
  previous,
  next,
  clouds,
  className = "",
  id,
  children,
}: {
  hour: Hour;
  previous?: Hour;
  next?: Hour;
  clouds?: CloudName;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-dark={isDark(hour) || undefined}
      className={`${styles.section} ${isDark(hour) ? "night" : ""} ${className}`}
    >
      <SkyBackdrop hour={hour} previous={previous} next={next} clouds={clouds} />
      {children}
    </section>
  );
}
