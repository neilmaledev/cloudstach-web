import { hook } from "./hook";
import { fragmentShader, vertexShader } from "./shader";

type Placement = {
  /** Position from the middle, in half heights of the canvas. */
  at: [number, number];
  zoom: number;
  /** Tilt around x, y and z. */
  tilt: [number, number, number];
};
type Scene = Placement & {
  /** Width over height the wide placement was drawn for; narrower windows shrink it to fit. */
  aspect: number;
  /** How far the hooks sit from being interlocked. */
  apart?: number;
  /** An extra turn for each hook. */
  turn?: [number, number];
  /** How much of the second hook exists yet. */
  built?: number;
  narrow: Placement;
};

const scenes = {
  home: {
    at: [1.38, -0.1],
    zoom: 1.14,
    tilt: [0.16, -0.5, 0.02],
    aspect: 1.6,
    narrow: { at: [0, -1.2], zoom: 0.56, tilt: [0.16, -0.45, 0] },
  },
  about: {
    at: [2.1, -0.2],
    zoom: 1.4,
    tilt: [-0.22, 0.55, -0.5],
    aspect: 1.89,
    narrow: { at: [0.1, -0.95], zoom: 0.72, tilt: [-0.2, 0.5, -0.45] },
  },
  products: {
    at: [1.85, -0.1],
    zoom: 1.2,
    tilt: [0.1, 0.42, 0.04],
    aspect: 1.89,
    built: 0.3,
    narrow: { at: [0, -0.95], zoom: 0.64, tilt: [0.1, 0.4, 0] },
  },
  contact: {
    at: [-0.4, -0.75],
    zoom: 0.78,
    tilt: [0.3, 0.5, 0.25],
    aspect: 1.4,
    narrow: { at: [0.3, 0.86], zoom: 0.26, tilt: [0.2, 0.5, 0.2] },
  },
  missing: {
    at: [0, 0.56],
    zoom: 0.68,
    tilt: [0.1, -0.3, 0],
    aspect: 1.2,
    apart: 0.95,
    turn: [0.3, -0.25],
    narrow: { at: [0, 0.5], zoom: 0.27, tilt: [0.1, -0.3, 0] },
  },
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof scenes;

const light = {
  day: { above: [0.75, 0.88, 1], below: [1, 0.93, 0.86], glow: 0 },
  night: { above: [0.32, 0.45, 0.85], below: [0.12, 0.16, 0.4], glow: 0.62 },
};

/** Distance from each point to the built part of the hook, so the shader can look it up. */
function distanceField(built: number, size = 160) {
  const kept = fields.get(built);
  if (kept) return { field: kept, size };
  const points = hook.slice(0, Math.max(3, Math.round(hook.length * built)));
  const field = new Float32Array(size * size);
  for (let j = 0; j < size; j++) {
    const y = ((j + 0.5) / size) * 4 - 2;
    for (let i = 0; i < size; i++) {
      const x = ((i + 0.5) / size) * 4 - 2;
      let nearest = Infinity;
      for (let k = 1; k < points.length; k++) {
        const [ax, ay] = points[k - 1];
        const bx = points[k][0] - ax;
        const by = points[k][1] - ay;
        const px = x - ax;
        const py = y - ay;
        const t = Math.max(0, Math.min(1, (px * bx + py * by) / (bx * bx + by * by)));
        const dx = px - bx * t;
        const dy = py - by * t;
        nearest = Math.min(nearest, dx * dx + dy * dy);
      }
      field[j * size + i] = Math.sqrt(nearest);
    }
  }
  fields.set(built, field);
  return { field, size };
}

const fields = new Map<number, Float32Array>();

/** Repaints the section's sky onto a small canvas for the glass to bend. */
function paintSky(section: HTMLElement) {
  const area = section.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1024 / area.width);
  canvas.width = Math.max(1, Math.round(area.width * scale));
  canvas.height = Math.max(1, Math.round(area.height * scale));
  const context = canvas.getContext("2d")!;
  context.scale(scale, scale);

  const sky = getComputedStyle(section.querySelector("[data-sky] > div")!);
  const color = (name: string) => sky.getPropertyValue(name).trim();
  const edge = Math.min(area.height * 0.4, 380) / area.height;
  const gradient = context.createLinearGradient(0, 0, 0, area.height);
  gradient.addColorStop(edge, color("--top"));
  gradient.addColorStop(1 - edge, color("--end"));
  context.fillStyle = gradient;
  context.fillRect(0, 0, area.width, area.height);

  for (const image of section.querySelectorAll<HTMLImageElement>("[data-sky] [data-clouds]")) {
    const at = image.getBoundingClientRect();
    if (!at.width) continue; // The other theme's clouds.
    // Drawn as they are now; `renderMark` paints the sky again when a late picture arrives.
    if (!image.complete || !image.naturalWidth) continue;
    context.filter = getComputedStyle(image).filter; // Night clouds are dimmed.
    context.drawImage(image, at.left - area.left, at.top - area.top, at.width, at.height);
  }
  return canvas;
}

const isDark = (section: HTMLElement) =>
  section.dataset.dark !== undefined || document.documentElement.dataset.theme === "dark";

type Engine = {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  uniform: (name: string) => WebGLUniformLocation | null;
  texture: (unit: number, name: string) => void;
};

/** Sets up WebGL without holding up the page. Null when the glass cannot be drawn well here. */
async function createEngine(): Promise<Engine | null> {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2");
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  // Asking whether it linked waits for the compiler, which can take seconds on Windows.
  // Browsers that compile in the background can say when that question is free to ask.
  const background = gl.getExtension("KHR_parallel_shader_compile");
  while (background && !gl.isContextLost()) {
    if (gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) break;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const uniform = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name)!;
  };
  const textures: WebGLTexture[] = [];
  const texture = (unit: number, name: string) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    if (textures[unit]) gl.deleteTexture(textures[unit]);
    textures[unit] = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(uniform(name), unit);
  };
  gl.uniform3f(uniform("uAb1"), 6.2, 2.5, 0.12);
  gl.uniform3f(uniform("uAb2"), 0.35, 0.18, 0.08);
  gl.uniform1f(uniform("uR"), 0.2);
  const engine = { canvas, gl, uniform, texture };
  loadHook(engine, 0, "uA", 1);
  loadHook(engine, 1, "uB", 1);

  if (tooSlow(engine)) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }
  canvas.addEventListener("webglcontextlost", () => {
    canvas.remove();
    shared = undefined;
  });
  return engine;
}

/** One for the whole site: only one page shows at a time, and setting up is the slow part. */
let shared: Promise<Engine | null> | undefined;

function loadHook({ gl, texture }: Engine, unit: number, name: string, built: number) {
  const { field, size } = distanceField(built);
  texture(unit, name);
  // Half floats: every WebGL 2 device can smooth them, unlike full floats.
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, size, size, 0, gl.RED, gl.FLOAT, field);
}

/**
 * Without a working graphics chip one full frame can take seconds and freeze the page. This
 * times a tiny one, taking the best of a few tries.
 */
function tooSlow({ canvas, gl, uniform }: Engine) {
  canvas.width = 160;
  canvas.height = 100;
  gl.viewport(0, 0, 160, 100);
  gl.uniform2f(uniform("uRes"), 160, 100);
  gl.uniform1f(uniform("uZoom"), 1.2);
  gl.uniform1i(uniform("uSamp"), 1);
  gl.uniformMatrix3fv(uniform("uRot"), false, [1, 0, 0, 0, 1, 0, 0, 0, 1]);
  const pixel = new Uint8Array(4);
  let best = Infinity;
  for (let i = 0; i < 6 && best > 20; i++) {
    const started = performance.now();
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(80, 50, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    best = Math.min(best, performance.now() - started);
  }
  return best > 20;
}

/** Draws the logo in glass over `section`. Resolves to a cleanup function. */
export async function renderMark(
  section: HTMLElement,
  holder: HTMLElement,
  name: SceneName,
  cancelled: () => boolean,
) {
  const engine = await (shared ??= createEngine());
  if (!engine || cancelled()) return;
  const { canvas, gl, uniform, texture } = engine;
  const scene: Scene = scenes[name];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = matchMedia("(width <= 760px)");

  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 0.9s";
  loadHook(engine, 1, "uB", scene.built ?? 1);
  texture(2, "uBg");
  gl.uniform2f(uniform("uT"), ...(scene.turn ?? [0, 0]));

  let density = still ? Math.min(devicePixelRatio, 1.5) : 0.8;
  let place: Placement = scene;

  const resize = () => {
    const { width, height } = section.getBoundingClientRect();
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("uRes"), canvas.width, canvas.height);
    if (narrow.matches) place = scene.narrow;
    else {
      const fit = Math.min(1, width / height / scene.aspect);
      place = { at: [scene.at[0] * fit, scene.at[1]], zoom: scene.zoom * fit, tilt: scene.tilt };
    }
    gl.uniform1f(uniform("uZoom"), place.zoom);
    gl.uniform1i(uniform("uSamp"), still ? 4 : 1);
  };

  let aimX = 0;
  let aimY = 0;
  let turnX = 0;
  let turnY = 0;

  const draw = (time: number) => {
    // The hooks slide together once, then sway.
    const progress = Math.min(Math.max((time - 0.25) / 1.9, 0), 1);
    const settled = 1 - Math.pow(1 - progress, 4);
    const sway = Math.sin(time * 0.7);
    const rest = scene.apart ?? 0;
    const gap = rest + (1 - settled) * 0.7 + (rest ? sway * 0.03 : 0);
    turnX += (aimX - turnX) * 0.06;
    turnY += (aimY - turnY) * 0.06;
    const x = place.tilt[0] + turnY + Math.sin(time * 0.55) * 0.05 * settled;
    const y = place.tilt[1] + turnX + sway * 0.11 * settled + (1 - settled) * 0.9;
    const z = place.tilt[2];
    const [sx, sy, sz] = [Math.sin(x), Math.sin(y), Math.sin(z)];
    const [cx, cy, cz] = [Math.cos(x), Math.cos(y), Math.cos(z)];
    // Rotation around y, then x, then z, by column.
    gl.uniformMatrix3fv(uniform("uRot"), false, [
      cz * cy - sz * sx * sy,
      sz * cy + cz * sx * sy,
      -cx * sy,
      -sz * cx,
      cz * cx,
      sx,
      cz * sy + sz * sx * cy,
      sz * sy - cz * sx * cy,
      cx * cy,
    ]);
    gl.uniform3f(uniform("uPos"), place.at[0], place.at[1] + sway * 0.012, 0);
    gl.uniform3f(uniform("uO1"), -gap, -gap * 0.25, 0);
    gl.uniform3f(uniform("uO2"), gap, gap * 0.25, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let stopped = false;
  let visible = true;
  let frozen = false;
  let ready = false;
  let frame = 0;
  let clock = 0;
  let last = 0;
  let spent = 0;
  let frames = 0;

  const loop = (now: number) => {
    const step = now - last;
    last = now;
    // Time stands still off screen, so the glass never jumps when it comes back.
    clock += Math.min(step, 100) / 1000;
    draw(clock);
    spent += step;
    frames++;
    // Judge the speed every 12 frames, or sooner when they are slow.
    if (frames === 12 || (frames > 2 && spent > 250)) {
      const average = spent / frames;
      if (average > 32 && density > 0.42) {
        density *= 0.82;
        resize();
        draw(clock);
      } else if (average > 60 && clock > 2.5) {
        // Too slow even at the lowest quality: leave one sharper picture and stop.
        frozen = true;
        density = 0.8;
        resize();
        draw(clock);
        return;
      }
      spent = 0;
      frames = 0;
    }
    frame = requestAnimationFrame(loop);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (stopped || !ready) return;
    if (still || frozen) return draw(still ? 9 : clock);
    if (!visible) return;
    spent = 0;
    frames = 0;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const refresh = () => {
    if (stopped || !section.offsetHeight) return; // The page has just been hidden.
    const sky = paintSky(section);
    const { above, below, glow } = light[isDark(section) ? "night" : "day"];
    gl.uniform3fv(uniform("uE1"), above);
    gl.uniform3fv(uniform("uE2"), below);
    gl.uniform1f(uniform("uGlow"), glow);
    gl.activeTexture(gl.TEXTURE2);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sky);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (!ready) {
      ready = true;
      holder.append(canvas);
      requestAnimationFrame(() => (canvas.style.opacity = "1"));
    }
    run();
  };

  const point = (event: PointerEvent) => {
    aimX = (event.clientX / innerWidth - 0.5) * 0.5;
    aimY = (event.clientY / innerHeight - 0.5) * 0.35;
  };
  if (!still) addEventListener("pointermove", point, { passive: true });

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  seen.observe(section);
  const resized = new ResizeObserver(() => {
    if (section.offsetHeight) resize();
    refresh();
  });
  resized.observe(section);
  const themed = new MutationObserver(refresh);
  themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  // Load events do not bubble, but they can be caught on the way down.
  section.addEventListener("load", refresh, true);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    seen.disconnect();
    resized.disconnect();
    themed.disconnect();
    removeEventListener("pointermove", point);
    section.removeEventListener("load", refresh, true);
    // Unless the next page has already taken it.
    if (canvas.parentNode === holder) canvas.remove();
  };
}
