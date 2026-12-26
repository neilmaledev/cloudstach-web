type Lens = { bezel: number; bend: number; blur: number };

const NS = "http://www.w3.org/2000/svg";
let filters: SVGSVGElement | null = null;
let count = 0;

function svg(name: string, attributes: Record<string, string | number>, children: Element[] = []) {
  const element = document.createElementNS(NS, name);
  for (const key in attributes) element.setAttribute(key, String(attributes[key]));
  element.append(...children);
  return element;
}

/** How far each point of the panel shifts what is behind it, stored as a red and green image. */
function displacementMap(width: number, height: number, radius: number, bezel: number) {
  // Half size is enough: the map is smooth, and it is four times quicker to make.
  const w = Math.ceil(width / 2);
  const h = Math.ceil(height / 2);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(w, h);
  const data = image.data;
  for (let y = 0; y < h; y++) {
    const py = ((y + 0.5) / h - 0.5) * height;
    const qy = Math.abs(py) - (height / 2 - radius);
    for (let x = 0; x < w; x++) {
      const px = ((x + 0.5) / w - 0.5) * width;
      const qx = Math.abs(px) - (width / 2 - radius);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const outside = Math.sqrt(ox * ox + oy * oy);
      const distance = outside + Math.min(Math.max(qx, qy), 0) - radius;
      const t = Math.min(Math.max(1 + distance / bezel, 0), 1);
      const slope = 1 - Math.sqrt(Math.max(0, 1 - t * t));
      let nx = 0;
      let ny = 0;
      if (outside > 0) {
        nx = (ox / outside) * Math.sign(px);
        ny = (oy / outside) * Math.sign(py);
      } else if (qx > qy) nx = Math.sign(px);
      else ny = Math.sign(py);
      const i = (y * w + x) * 4;
      data[i] = 128 - nx * slope * 127;
      data[i + 1] = 128 - ny * slope * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function makeFilter(id: string, width: number, height: number, map: string, lens: Lens) {
  // Blue bends a little more than red, as it does in real glass.
  const channel = (row: number, strength: number, result: string) => {
    const matrix = Array(20).fill(0);
    matrix[row * 5 + row] = 1;
    matrix[18] = 1;
    return [
      svg("feDisplacementMap", {
        in: "blurred",
        in2: "map",
        scale: lens.bend * strength,
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: `${result}-bent`,
      }),
      svg("feColorMatrix", { in: `${result}-bent`, values: matrix.join(" "), result }),
    ];
  };
  const area = { x: 0, y: 0, width, height };
  return svg(
    "filter",
    {
      id,
      ...area,
      filterUnits: "userSpaceOnUse",
      primitiveUnits: "userSpaceOnUse",
      "color-interpolation-filters": "sRGB",
    },
    [
      svg("feImage", { href: map, ...area, preserveAspectRatio: "none", result: "map" }),
      svg("feGaussianBlur", { in: "SourceGraphic", stdDeviation: lens.blur, result: "blurred" }),
      ...channel(0, 0.88, "red"),
      ...channel(1, 1, "green"),
      ...channel(2, 1.12, "blue"),
      svg("feBlend", { in: "red", in2: "green", mode: "screen", result: "both" }),
      svg("feBlend", { in: "both", in2: "blue", mode: "screen" }),
    ],
  );
}

/** Bends light at the rim of a panel and keeps up with its size. Returns a cleanup function. */
export function bendLight(node: HTMLElement, lens: Lens) {
  // Safari and Firefox accept url() here but draw nothing, which would lose the frosting too.
  // Only Chromium has userAgentData.
  if (!("userAgentData" in navigator)) return;

  const id = `lens-${count++}`;
  let filter: Element | null = null;
  let size = "";
  let near = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let idle = 0;

  const clear = () => {
    filter?.remove();
    filter = null;
    size = "";
    node.style.removeProperty("backdrop-filter");
  };

  const apply = () => {
    const width = node.offsetWidth;
    const height = node.offsetHeight;
    if (!near || !width || !height || size === `${width}x${height}`) return;
    size = `${width}x${height}`;
    const corner = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
    const radius = Math.min(corner, width / 2, height / 2);
    const map = displacementMap(width, height, radius, Math.min(lens.bezel, height / 2, radius));
    const next = makeFilter(id, width, height, map, lens);
    if (!filters) {
      filters = svg("svg", { "aria-hidden": "true" }) as SVGSVGElement;
      filters.style.cssText = "position:absolute;width:0;height:0";
      document.body.append(filters);
    }
    filter?.remove();
    filters.append(next);
    filter = next;
    node.style.setProperty("backdrop-filter", `url(#${id}) saturate(1.5)`);
  };

  // One panel at a time, between other work, so a page full of them never stutters.
  const queue = () => {
    cancelIdleCallback(idle);
    idle = requestIdleCallback(apply, { timeout: 400 });
  };

  // Panels are prepared shortly before they scroll into view, not all at once.
  const nearby = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      queue();
    },
    { rootMargin: "400px" },
  );
  const resized = new ResizeObserver(() => {
    clearTimeout(timer);
    // The old filter no longer fits, so show plain frosting until the size settles.
    if (size && size !== `${node.offsetWidth}x${node.offsetHeight}`) clear();
    timer = setTimeout(queue, 120);
  });
  nearby.observe(node);
  resized.observe(node);

  return () => {
    nearby.disconnect();
    resized.disconnect();
    clearTimeout(timer);
    cancelIdleCallback(idle);
    clear();
  };
}
