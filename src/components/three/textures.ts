import * as THREE from "three";

/** Surface maps painted once in the browser, so nothing is fetched at runtime. */

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paint(size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

function blobs(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
  radius: [number, number],
  colors: string[],
  alpha: number,
) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = radius[0] + rand() * (radius[1] - radius[0]);
    const color = colors[Math.floor(rand() * colors.length)] ?? "#000";
    // Only wrap across edges the blob actually touches so the map tiles without seams.
    const xs = [0];
    if (x - r < 0) xs.push(size);
    if (x + r > size) xs.push(-size);
    const ys = [0];
    if (y - r < 0) ys.push(size);
    if (y + r > size) ys.push(-size);
    const a = alpha * (0.4 + rand() * 0.6);
    for (const dx of xs) {
      for (const dy of ys) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = a;
        ctx.fillStyle = g;
        ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
      }
    }
  }
  ctx.globalAlpha = 1;
}

/** Fine lines running along the length of the bar (the V direction). */
function streaks(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
  shades: [number, number],
  alpha: number,
) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = size * (0.15 + rand() * 0.85);
    const v = Math.round(shades[0] + rand() * (shades[1] - shades[0]));
    ctx.globalAlpha = alpha * (0.3 + rand() * 0.7);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    const w = rand() < 0.85 ? 1 : 2;
    ctx.fillRect(x, y, w, len);
    ctx.fillRect(x, y - size, w, len);
  }
  ctx.globalAlpha = 1;
}

function speckle(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
  colors: string[],
  alpha: number,
) {
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = alpha * rand();
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)] ?? "#000";
    const s = 1 + Math.floor(rand() * 2);
    ctx.fillRect(rand() * size, rand() * size, s, s);
  }
  ctx.globalAlpha = 1;
}

export type SteelTextures = {
  /** Hot-rolled steel with mill scale: colour and matching roughness. */
  scaleColor: THREE.Texture;
  scaleRough: THREE.Texture;
  /** Bright drawn steel: fine lines along the length. */
  brushed: THREE.Texture;
  /** Galvanised zinc spangle. */
  galvColor: THREE.Texture;
  galvRough: THREE.Texture;
  /** Yard floor. */
  floorColor: THREE.Texture;
  floorAlpha: THREE.Texture;
};

let cache: SteelTextures | undefined;

export function getSteelTextures(): SteelTextures {
  if (cache) return cache;

  const scaleColor = paint(256, (ctx, s) => {
    const r = rng(11);
    ctx.fillStyle = "#565b62";
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 48, [16, 56], ["#2f343b", "#3b4450", "#6a7078", "#454a52"], 0.5);
    blobs(ctx, s, r, 22, [4, 18], ["#6b4a36", "#5a3f30", "#7a5a44"], 0.28);
    streaks(ctx, s, r, 420, [40, 150], 0.22);
    speckle(ctx, s, r, 2400, ["#23272c", "#8a9199", "#6d5140"], 0.5);
  });
  scaleColor.colorSpace = THREE.SRGBColorSpace;

  const scaleRough = paint(256, (ctx, s) => {
    const r = rng(11);
    ctx.fillStyle = "#b4b4b4";
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 48, [16, 56], ["#f0f0f0", "#808080", "#d8d8d8", "#6a6a6a"], 0.55);
    streaks(ctx, s, r, 420, [70, 230], 0.25);
    speckle(ctx, s, r, 2400, ["#ffffff", "#505050"], 0.5);
  });

  const brushed = paint(256, (ctx, s) => {
    const r = rng(23);
    ctx.fillStyle = "#8c8c8c";
    ctx.fillRect(0, 0, s, s);
    streaks(ctx, s, r, 1600, [50, 215], 0.3);
    blobs(ctx, s, r, 16, [20, 60], ["#b8b8b8", "#6e6e6e"], 0.25);
  });

  const galvColor = paint(256, (ctx, s) => {
    const r = rng(37);
    ctx.fillStyle = "#b9bfc5";
    ctx.fillRect(0, 0, s, s);
    // Spangle: overlapping crystalline flakes.
    for (let i = 0; i < 260; i++) {
      const x = r() * s;
      const y = r() * s;
      const size = 6 + r() * 18;
      const v = Math.round(150 + r() * 95);
      ctx.globalAlpha = 0.16 + r() * 0.2;
      ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
      ctx.beginPath();
      const sides = 4 + Math.floor(r() * 3);
      const start = r() * Math.PI * 2;
      for (let k = 0; k < sides; k++) {
        const a = start + (k / sides) * Math.PI * 2;
        const rr = size * (0.55 + r() * 0.45);
        const px = x + Math.cos(a) * rr;
        const py = y + Math.sin(a) * rr;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    streaks(ctx, s, r, 240, [120, 240], 0.12);
  });
  galvColor.colorSpace = THREE.SRGBColorSpace;

  const galvRough = paint(256, (ctx, s) => {
    const r = rng(41);
    ctx.fillStyle = "#909090";
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 72, [6, 22], ["#d0d0d0", "#585858"], 0.4);
    streaks(ctx, s, r, 320, [70, 210], 0.2);
  });

  const floorColor = paint(256, (ctx, s) => {
    const r = rng(53);
    ctx.fillStyle = "#3a3a3b";
    ctx.fillRect(0, 0, s, s);
    blobs(ctx, s, r, 56, [12, 60], ["#2a2a2b", "#4b4b4c", "#343331"], 0.4);
    speckle(ctx, s, r, 4000, ["#1c1c1c", "#6a6a6a", "#55524c"], 0.5);
  });
  floorColor.colorSpace = THREE.SRGBColorSpace;
  floorColor.repeat.set(4, 4);

  const floorAlpha = paint(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.45, "#bbb");
    g.addColorStop(1, "#000");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
  floorAlpha.wrapS = THREE.ClampToEdgeWrapping;
  floorAlpha.wrapT = THREE.ClampToEdgeWrapping;

  cache = { scaleColor, scaleRough, brushed, galvColor, galvRough, floorColor, floorAlpha };
  return cache;
}
