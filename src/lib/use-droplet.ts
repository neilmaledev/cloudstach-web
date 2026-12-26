import { useEffect, type RefObject } from "react";

/**
 * Slides the group's `.drop` under whichever `[data-stop]` is pointed at or
 * focused, and back to the current one afterwards. `current` is anything that
 * changes when a different item becomes the current one.
 */
export function useDroplet(ref: RefObject<HTMLElement | null>, current: unknown) {
  useEffect(() => {
    const group = ref.current;
    const drop = group?.querySelector<HTMLElement>(".drop");
    if (!group || !drop) return;

    const move = (item: Element | null) => {
      const to = item?.getBoundingClientRect();
      if (!to?.width) {
        drop.style.opacity = "0";
        return;
      }
      const from = group.getBoundingClientRect();
      const x = to.left - from.left - group.clientLeft;
      const y = to.top - from.top - group.clientTop;
      drop.style.opacity = "1";
      drop.style.transform = `translate(${x}px, ${y}px)`;
      drop.style.width = `${to.width}px`;
      drop.style.height = `${to.height}px`;
    };
    const rest = () => move(group.querySelector("[data-stop][aria-current], [data-stop][data-on]"));
    const follow = (event: Event) => {
      const item = (event.target as Element).closest("[data-stop]");
      if (item) move(item);
    };

    group.addEventListener("pointerover", follow);
    group.addEventListener("pointerleave", rest);
    group.addEventListener("focusin", follow);
    group.addEventListener("focusout", rest);
    const resized = new ResizeObserver(rest);
    resized.observe(group);
    return () => {
      group.removeEventListener("pointerover", follow);
      group.removeEventListener("pointerleave", rest);
      group.removeEventListener("focusin", follow);
      group.removeEventListener("focusout", rest);
      resized.disconnect();
    };
  }, [ref, current]);
}
