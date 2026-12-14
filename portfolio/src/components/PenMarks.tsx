import * as React from "react";

type Pt = [number, number];

export type Mark = { text: string; mark: "" | "under" | "oval" };
export type MarkKind = "oval" | "under" | "box";

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/** Deterministic 0..1 noise, so pen marks look the same on every render. */
export function rand(seed: number): () => number {
  let s = (Math.floor(seed * 9973) ^ 0x9e3779b9) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function r1(n: number): string {
  return (Math.round(n * 10) / 10).toString();
}

/** Catmull-Rom through the points, as cubic Béziers. */
export function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = "M" + r1(pts[0][0]) + " " + r1(pts[0][1]);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d +=
      "C" +
      r1(c1[0]) +
      " " +
      r1(c1[1]) +
      " " +
      r1(c2[0]) +
      " " +
      r1(c2[1]) +
      " " +
      r1(p2[0]) +
      " " +
      r1(p2[1]);
  }
  return d;
}

/** A hand-drawn loop around a w×h box: a bit more than one turn, never closed. */
export function ovalPath(w: number, h: number, seed: number): string {
  const R = rand(seed);
  const cx = w / 2;
  const cy = h / 2;
  const rx = Math.max(4, w / 2 - 3);
  const ry = Math.max(4, h / 2 - 3);
  const start = -2.5 + R() * 0.6;
  const sweep = Math.PI * 2 * (1.1 + R() * 0.08);
  const n = 30;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = start + sweep * t;
    const k = 1.04 - 0.09 * t + (R() - 0.5) * 0.03;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k + (t - 0.5) * 2]);
  }
  return smoothPath(pts);
}

/** A quick underline with a short return stroke. */
export function underlinePath(w: number, h: number, seed: number): string {
  const R = rand(seed);
  const y = h - 4;
  const pts: Pt[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    pts.push([2 + ((w - 4) * i) / n, y + Math.sin(i * 1.3 + R() * 2) * 1.4 - i * 0.25]);
  }
  const back = 0.35 + R() * 0.25;
  const end = pts[pts.length - 1];
  return (
    smoothPath(pts) +
    "Q" +
    r1(end[0] + 3) +
    " " +
    r1(end[1] + 1.5) +
    " " +
    r1(end[0] - 6) +
    " " +
    r1(y + 2.6) +
    "L" +
    r1(w * (1 - back)) +
    " " +
    r1(y + 3.2 + R())
  );
}

/** A loose rectangle whose corners overshoot, like a box drawn in two goes. */
export function boxPath(w: number, h: number, seed: number): string {
  const R = rand(seed);
  const j = () => (R() - 0.5) * 4;
  const o = 6;
  return (
    "M" +
    r1(-o + j()) +
    " " +
    r1(2 + j()) +
    "L" +
    r1(w + o + j()) +
    " " +
    r1(j()) +
    "M" +
    r1(w - 2 + j()) +
    " " +
    r1(-o + j()) +
    "L" +
    r1(w + j()) +
    " " +
    r1(h + o + j()) +
    "M" +
    r1(w + o + j()) +
    " " +
    r1(h - 2 + j()) +
    "L" +
    r1(-o + j()) +
    " " +
    r1(h + j()) +
    "M" +
    r1(2 + j()) +
    " " +
    r1(h + o + j()) +
    "L" +
    r1(j()) +
    " " +
    r1(-o + j())
  );
}

/** "plain *under* and [oval]" → runs. Unclosed markers stay literal. */
export function parseMarks(s: string): Mark[] {
  const out: Mark[] = [];
  const re = /\*([^*]+)\*|\[([^\]]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index), mark: "" });
    out.push(m[1] != null ? { text: m[1], mark: "under" } : { text: m[2], mark: "oval" });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last), mark: "" });
  return out;
}

/** Strips *under* and [oval] markers for plain-text contexts (SEO metadata, titles). */
export function stripMarks(s: string): string {
  return s.replace(/\*([^*]+)\*|\[([^\]]+)\]/g, "$1$2");
}

/** A pen mark sized to its parent: an oval round it, a line under it, or a sketchy box. */
export function PenMark({
  kind,
  seed = 1,
  padX = 10,
  padY = 6,
}: {
  kind: MarkKind;
  seed?: number;
  padX?: number;
  padY?: number;
}) {
  const ref = React.useRef<SVGSVGElement | null>(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  useIso(() => {
    const host = ref.current && ref.current.parentElement;
    if (!host) return;
    const measure = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      setBox((b) => (b.w === w && b.h === h ? b : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);
  const W = Math.max(1, box.w + padX * 2);
  const H = Math.max(1, box.h + padY * 2);
  const d =
    kind === "oval" ? ovalPath(W, H, seed) : kind === "under" ? underlinePath(W, H, seed) : boxPath(box.w, box.h, seed);
  const vb = kind === "box" ? -padX + " " + -padY + " " + W + " " + H : "0 0 " + W + " " + H;
  return (
    <svg ref={ref} className="mgn-mark" aria-hidden="true" viewBox={vb} style={{ left: -padX, top: -padY, width: W, height: H }}>
      <path className="mgn-draw" pathLength={1} d={d} />
    </svg>
  );
}

/** Text with *underlined* and [circled] phrases in periwinkle pen. */
export function Marked({ text, seed = 1 }: { text: string; seed?: number }) {
  return (
    <>
      {parseMarks(text).map((m, i) =>
        m.mark ? (
          <span key={i} className="mgn-mk">
            {m.text}
            <PenMark kind={m.mark} seed={seed + i} padX={m.mark === "oval" ? 9 : 1} padY={m.mark === "oval" ? 4 : 7} />
          </span>
        ) : (
          <React.Fragment key={i}>{m.text}</React.Fragment>
        )
      )}
    </>
  );
}
