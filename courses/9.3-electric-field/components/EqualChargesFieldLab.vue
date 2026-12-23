<!-- 第 15 页：等量异种与等量同种正电荷的电场线，点击后叠加连线、中垂线与 O 点 -->
<script setup lang="ts">
// 两条场线均由点电荷场 E = Σ q(r-r_i)/|r-r_i|³ 的归一化方向做 RK4 追踪，
// 不在模板中手描“好看”的贝塞尔曲线；只画几何与方向，不标数值。
defineProps<{ showAnalysis?: boolean }>();

interface Charge {
  x: number;
  y: number;
  q: number;
}
interface Point {
  x: number;
  y: number;
}
const W = 420;
const H = 290;
const MID = 210;
const CY = 145;
const LX = 140;
const RX = 280;
const R0 = 11;

const field = (p: Point, charges: Charge[]): Point => {
  let ex = 0;
  let ey = 0;
  for (const c of charges) {
    const dx = p.x - c.x;
    const dy = p.y - c.y;
    const r2 = Math.max(dx * dx + dy * dy, 36);
    const r = Math.sqrt(r2);
    const k = c.q / (r2 * r);
    ex += k * dx;
    ey += k * dy;
  }
  return { x: ex, y: ey };
};

const unit = (p: Point, charges: Charge[], sign: number): Point | null => {
  const e = field(p, charges);
  const m = Math.hypot(e.x, e.y);
  if (!Number.isFinite(m) || m < 1e-7) return null;
  return { x: (sign * e.x) / m, y: (sign * e.y) / m };
};

const trace = (start: Point, charges: Charge[], sign: number, sink?: Point): Point[] => {
  const pts: Point[] = [start];
  let p = start;
  const ds = 1.7;
  for (let n = 0; n < 1000; n++) {
    const k1 = unit(p, charges, sign);
    if (!k1) break;
    const p2 = { x: p.x + (k1.x * ds) / 2, y: p.y + (k1.y * ds) / 2 };
    const k2 = unit(p2, charges, sign);
    if (!k2) break;
    const p3 = { x: p.x + (k2.x * ds) / 2, y: p.y + (k2.y * ds) / 2 };
    const k3 = unit(p3, charges, sign);
    if (!k3) break;
    const p4 = { x: p.x + k3.x * ds, y: p.y + k3.y * ds };
    const k4 = unit(p4, charges, sign);
    if (!k4) break;
    p = {
      x: p.x + (ds * (k1.x + 2 * k2.x + 2 * k3.x + k4.x)) / 6,
      y: p.y + (ds * (k1.y + 2 * k2.y + 2 * k3.y + k4.y)) / 6,
    };
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) break;
    if (p.x < -4 || p.x > W + 4 || p.y < -4 || p.y > H + 4) break;
    pts.push(p);
    if (sink && n > 10 && Math.hypot(p.x - sink.x, p.y - sink.y) < R0 + 1) break;
    if (n > 8 && pts.length > 4) {
      const q = pts[pts.length - 5];
      if (Math.hypot(p.x - q.x, p.y - q.y) < 0.3) break;
    }
  }
  return pts;
};

const pathOf = (pts: Point[]): string =>
  pts.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

interface Stroke {
  d: string;
  arrow: { x: number; y: number; angle: number } | null;
}

const makeStroke = (pts: Point[], physicalSign: number): Stroke => {
  if (pts.length < 4) return { d: "", arrow: null };
  const i = Math.floor(pts.length * 0.42);
  const a = pts[Math.max(0, i - 1)];
  const b = pts[Math.min(pts.length - 1, i + 1)];
  return {
    d: pathOf(pts),
    arrow: {
      x: pts[i].x,
      y: pts[i].y,
      angle: (Math.atan2((b.y - a.y) * physicalSign, (b.x - a.x) * physicalSign) * 180) / Math.PI,
    },
  };
};

// 等量异种：左 +q、右 -q。正向从正电荷出射；负电荷右侧的入射线反向追踪。
const dipoleCharges: Charge[] = [
  { x: LX, y: CY, q: 1 },
  { x: RX, y: CY, q: -1 },
];
const dipoleForward: Stroke[] = [];
for (let deg = 0; deg < 360; deg += 30) {
  const a = (deg * Math.PI) / 180;
  const start = { x: LX + R0 * Math.cos(a), y: CY + R0 * Math.sin(a) };
  const pts = trace(start, dipoleCharges, 1, { x: RX, y: CY });
  if (pts.length >= 4) dipoleForward.push(makeStroke(pts, 1));
}
const dipoleIncoming: Stroke[] = [];
for (const deg of [-75, -50, -25, 0, 25, 50, 75]) {
  const a = (deg * Math.PI) / 180;
  const start = { x: RX + R0 * Math.cos(a), y: CY + R0 * Math.sin(a) };
  const pts = trace(start, dipoleCharges, -1);
  if (pts.length >= 4) dipoleIncoming.push(makeStroke(pts, -1));
}
const dipole = [...dipoleForward, ...dipoleIncoming];
const arrowTransform = (s: Stroke): string =>
  s.arrow
    ? `translate(${s.arrow.x.toFixed(1)} ${s.arrow.y.toFixed(1)}) rotate(${s.arrow.angle.toFixed(1)})`
    : "";

// 等量同种（均取正）：两条都是从各自电荷向外发散的场线。
const likeCharges: Charge[] = [
  { x: LX, y: CY, q: 1 },
  { x: RX, y: CY, q: 1 },
];
const like: Stroke[] = [];
for (const cx of [LX, RX]) {
  for (let deg = 0; deg < 360; deg += 30) {
    const a = (deg * Math.PI) / 180;
    const start = { x: cx + R0 * Math.cos(a), y: CY + R0 * Math.sin(a) };
    const pts = trace(start, likeCharges, 1);
    if (pts.length >= 4) like.push(makeStroke(pts, 1));
  }
}
</script>

<template>
  <div class="ec-page">
    <div class="ec-pane">
      <svg class="ec-svg" viewBox="0 0 420 290" role="img" aria-label="等量异种点电荷的电场线">
        <path
          v-for="(s, i) in dipole"
          :key="`dp${i}`"
          :d="s.d"
          fill="none"
          stroke="var(--c-field)"
          stroke-width="2.1"
          stroke-linecap="round"
        />
        <polygon
          v-for="(s, i) in dipole"
          :key="`dq${i}`"
          v-show="s.arrow"
          points="-4,-3.8 7.5,0 -4,3.8"
          fill="var(--c-field)"
          :transform="arrowTransform(s)"
        />
        <g v-if="showAnalysis" fill="none" stroke-width="2" stroke-dasharray="7 6">
          <line :x1="72" :y1="CY" :x2="348" :y2="CY" stroke="var(--c-accent)" />
          <line :x1="MID" :y1="18" :x2="MID" :y2="274" stroke="var(--c-accent-2)" />
          <circle
            :cx="MID"
            :cy="CY"
            r="5"
            fill="var(--c-accent)"
            stroke="var(--c-bg)"
            stroke-width="2"
            stroke-dasharray="none"
          />
          <text
            x="220"
            y="169"
            fill="var(--c-accent)"
            stroke="none"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="21"
          >
            O
          </text>
        </g>
        <circle :cx="LX" :cy="CY" :r="R0" fill="var(--c-danger)" />
        <text
          :x="LX"
          :y="CY"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Main"
          font-size="19"
          fill="#fff"
        >
          +
        </text>
        <circle :cx="RX" :cy="CY" :r="R0" fill="var(--c-velocity)" />
        <text
          :x="RX"
          :y="CY"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Main"
          font-size="19"
          fill="#fff"
        >
          −
        </text>
      </svg>
    </div>

    <div class="ec-pane">
      <svg class="ec-svg" viewBox="0 0 420 290" role="img" aria-label="等量同种正电荷的电场线">
        <path
          v-for="(s, i) in like"
          :key="`lp${i}`"
          :d="s.d"
          fill="none"
          stroke="var(--c-field)"
          stroke-width="2.1"
          stroke-linecap="round"
        />
        <polygon
          v-for="(s, i) in like"
          :key="`lq${i}`"
          v-show="s.arrow"
          points="-4,-3.8 7.5,0 -4,3.8"
          fill="var(--c-field)"
          :transform="arrowTransform(s)"
        />
        <g v-if="showAnalysis" fill="none" stroke-width="2" stroke-dasharray="7 6">
          <line :x1="72" :y1="CY" :x2="348" :y2="CY" stroke="var(--c-accent)" />
          <line :x1="MID" :y1="18" :x2="MID" :y2="274" stroke="var(--c-accent-2)" />
          <circle
            :cx="MID"
            :cy="CY"
            r="5"
            fill="var(--c-accent)"
            stroke="var(--c-bg)"
            stroke-width="2"
            stroke-dasharray="none"
          />
          <text
            x="220"
            y="169"
            fill="var(--c-accent)"
            stroke="none"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="21"
          >
            O
          </text>
        </g>
        <circle :cx="LX" :cy="CY" :r="R0" fill="var(--c-danger)" />
        <text
          :x="LX"
          :y="CY"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Main"
          font-size="19"
          fill="#fff"
        >
          +
        </text>
        <circle :cx="RX" :cy="CY" :r="R0" fill="var(--c-danger)" />
        <text
          :x="RX"
          :y="CY"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Main"
          font-size="19"
          fill="#fff"
        >
          +
        </text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.ec-page {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;

  width: 100%;
  min-width: 0;
}

.ec-pane {
  overflow: hidden;

  width: 88%;
  min-width: 0;
  margin-inline: auto;
  border: 1px solid color-mix(in srgb, var(--c-neutral-700) 55%, transparent);
  border-radius: 1rem;

  background: color-mix(in srgb, var(--c-neutral-900) 24%, transparent);
}

.ec-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
