/**
 * Material 3 Expressive shapes.
 *
 * - `officialPath` is the exact outline from the M3 shape library (draw it when a shape is at rest).
 * - `shape` samples that outline at fixed angles from the centre (ray casting). Every shape
 *   gets the same number of points at the same angles, so any two of them morph by plain
 *   point interpolation — all M3 library shapes used here are star-shaped around the centre.
 */
import { M3_SHAPE_PATHS, type ShapeName } from "./m3-shape-paths";

export type { ShapeName };
export const POINTS = 240;

/** Official box: 380×380, centre 190. A circle has radius 160 → unit radius 1. */
const BOX = 380;
const C = 190;
const R = 160;

/** The official outline (380 box). Use with `OFFICIAL_VIEWBOX` so a circle fills the box. */
export function officialPath(name: ShapeName): string {
  return M3_SHAPE_PATHS[name];
}
export const OFFICIAL_VIEWBOX = `${C - R} ${C - R} ${R * 2} ${R * 2}`;

/* ---------- flatten the SVG path (absolute M/L/H/V/C/Z only, as shipped) ---------- */

function flatten(d: string): number[] {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const pts: number[] = [];
  let i = 0;
  let cmd = "";
  let x = 0;
  let y = 0;
  const num = () => parseFloat(t[i++]);
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) cmd = t[i++];
    switch (cmd) {
      case "M":
        x = num();
        y = num();
        pts.push(x, y);
        cmd = "L";
        break;
      case "L":
        x = num();
        y = num();
        pts.push(x, y);
        break;
      case "H":
        x = num();
        pts.push(x, y);
        break;
      case "V":
        y = num();
        pts.push(x, y);
        break;
      case "C": {
        const a = [num(), num(), num(), num(), num(), num()];
        for (let k = 1; k <= 16; k++) {
          const s = k / 16;
          const u = 1 - s;
          pts.push(
            u * u * u * x + 3 * u * u * s * a[0] + 3 * u * s * s * a[2] + s * s * s * a[4],
            u * u * u * y + 3 * u * u * s * a[1] + 3 * u * s * s * a[3] + s * s * s * a[5],
          );
        }
        x = a[4];
        y = a[5];
        break;
      }
      case "Z":
      case "z":
        break;
      default:
        throw new Error(`Unsupported path command ${cmd}`);
    }
  }
  return pts;
}

/* ---------- polar sampling ---------- */

export type Shape = Float32Array; // [x0, y0, x1, y1, ...] unit space, centre (0,0), circle radius 1

const cache = new Map<string, Shape>();

export function shape(name: ShapeName, points = POINTS): Shape {
  const key = `${name}:${points}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const poly = flatten(M3_SHAPE_PATHS[name]);
  const n = poly.length / 2;
  const out = new Float32Array(points * 2);
  for (let i = 0; i < points; i++) {
    // start at 12 o'clock, go clockwise (screen coordinates)
    const a = (i / points) * Math.PI * 2 - Math.PI / 2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let best = 0;
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      const x1 = poly[j * 2] - C;
      const y1 = poly[j * 2 + 1] - C;
      const ex = poly[k * 2] - C - x1;
      const ey = poly[k * 2 + 1] - C - y1;
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const tRay = (x1 * ey - y1 * ex) / den;
      const s = (x1 * dy - y1 * dx) / den;
      if (tRay > 0 && s >= 0 && s <= 1 && tRay > best) best = tRay;
    }
    const r = best / R;
    out[i * 2] = dx * r;
    out[i * 2 + 1] = dy * r;
  }
  cache.set(key, out);
  return out;
}

/** Smooth closed path through the points (Catmull-Rom → cubic Bézier), in a size×size box. */
export function toPath(pts: ArrayLike<number>, size: number): string {
  const n = pts.length / 2;
  const h = size / 2;
  const X = (i: number) => pts[((i + n) % n) * 2] * h + h;
  const Y = (i: number) => pts[((i + n) % n) * 2 + 1] * h + h;
  let d = `M${X(0).toFixed(2)} ${Y(0).toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const c1x = X(i) + (X(i + 1) - X(i - 1)) / 6;
    const c1y = Y(i) + (Y(i + 1) - Y(i - 1)) / 6;
    const c2x = X(i + 1) - (X(i + 2) - X(i)) / 6;
    const c2y = Y(i + 1) - (Y(i + 2) - Y(i)) / 6;
    d += `C${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${X(i + 1).toFixed(2)} ${Y(i + 1).toFixed(2)}`;
  }
  return d + "Z";
}

const scratch = new Float32Array(POINTS * 2);

/**
 * Interpolated path between two shapes. `t` is clamped to [0, 1]: springs drive the
 * morph, but extrapolating outlines past their target distorts the M3 geometry.
 */
export function morphPath(a: Shape, b: Shape, t: number, size: number): string {
  const k = Math.min(Math.max(t, 0), 1);
  for (let i = 0; i < scratch.length; i++) scratch[i] = a[i] + (b[i] - a[i]) * k;
  return toPath(scratch, size);
}

/** Sampled (morph-compatible) path: same structure for every shape with equal `points`. */
export function staticPath(name: ShapeName, size: number, points = 96): string {
  return toPath(shape(name, points), size);
}

/**
 * CSS `polygon()` for clip-path, in % of the element box. Equal `points` → CSS can
 * transition between two shapes. `inset` shrinks the shape so overshoot never clips.
 */
export function clipPolygon(name: ShapeName, points = 120, inset = 0): string {
  const s = shape(name, points);
  const scale = 50 * (1 - inset);
  let out = "polygon(";
  for (let i = 0; i < points; i++) {
    out += `${(50 + s[i * 2] * scale).toFixed(2)}% ${(50 + s[i * 2 + 1] * scale).toFixed(2)}%`;
    out += i < points - 1 ? "," : ")";
  }
  return out;
}

/** 4-point sparkle used across the brand. */
export function sparklePath(size: number, k = 0.16): string {
  const s = size / 2;
  const q = k * s;
  const c = s;
  return `M${c} ${c - s}Q${c + q} ${c - q} ${c + s} ${c}Q${c + q} ${c + q} ${c} ${c + s}Q${c - q} ${c + q} ${c - s} ${c}Q${c - q} ${c - q} ${c} ${c - s}Z`;
}

export const SHAPE_BOX = BOX;
