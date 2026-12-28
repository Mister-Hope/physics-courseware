<!-- 4.2 第 6 页：弯曲光导纤维中的全反射；光线与芯/套同心圆弧边界的交点、反射方向由几何计算得出 -->
<template>
  <svg viewBox="0 0 840 350" width="840" height="350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fiber-clad-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#475569" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="fiber-core-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#0369a1" />
        <stop offset="0.5" stop-color="#0ea5e9" />
        <stop offset="1" stop-color="#0369a1" />
      </linearGradient>
    </defs>
    <rect x="28" y="22" width="24" height="15" rx="4" fill="#0ea5e9" />
    <text x="60" y="38" fill="var(--c-text-dim)" font-size="24">纤芯</text>
    <rect x="154" y="22" width="24" height="15" rx="4" fill="#475569" />
    <text x="186" y="38" fill="var(--c-text-dim)" font-size="24">外套</text>
    <path :d="arcPath(1085)" fill="none" stroke="url(#fiber-clad-grad)" stroke-width="100" stroke-linecap="butt" />
    <path :d="arcPath(1135)" fill="none" stroke="#94a3b8" stroke-width="2" opacity="0.55" />
    <path :d="arcPath(1035)" fill="none" stroke="#94a3b8" stroke-width="2" opacity="0.55" />
    <path :d="arcPath(1085)" fill="none" stroke="url(#fiber-core-grad)" stroke-width="62" stroke-linecap="butt" />
    <path :d="arcPath(1076)" fill="none" stroke="#e0f2fe" stroke-width="3" opacity="0.14" />
    <path :d="arcPath(1054)" fill="none" stroke="#bae6fd" stroke-width="1.8" opacity="0.72" />
    <path :d="arcPath(1116)" fill="none" stroke="#bae6fd" stroke-width="1.8" opacity="0.72" />
    <g v-if="showRays">
      <g stroke-linecap="round" opacity="0.15">
        <line
          v-for="(seg, index) in trace.segments"
          :key="`glow-${index}`"
          :x1="seg.from.x"
          :y1="seg.from.y"
          :x2="seg.to.x"
          :y2="seg.to.y"
          stroke="#e2a846"
          stroke-width="12"
        />
        <line :x1="trace.exit.x" :y1="trace.exit.y" :x2="trace.outgoingEnd.x" :y2="trace.outgoingEnd.y" stroke="#e2a846" stroke-width="12" />
      </g>
      <CourseArrow v-for="(seg, index) in trace.segments" :key="index" :from="seg.from" :to="seg.to" stroke="var(--c-accent)" :stroke-width="3.6" />
      <CourseArrow :from="trace.exit" :to="trace.outgoingEnd" stroke="var(--c-accent)" :stroke-width="3.6" />
      <circle :cx="trace.points[1].x" :cy="trace.points[1].y" r="3.6" fill="var(--c-text)" />
      <line
        :x1="trace.normalStart.x"
        :y1="trace.normalStart.y"
        :x2="trace.normalEnd.x"
        :y2="trace.normalEnd.y"
        stroke="var(--c-text)"
        stroke-width="2"
        stroke-dasharray="6 6"
        opacity="0.9"
      />
      <path :d="trace.angleArc" fill="none" stroke="var(--c-accent)" stroke-width="2.3" />
      <text
        :x="trace.angleLabel.x"
        :y="trace.angleLabel.y"
        fill="var(--c-accent)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="25"
        text-anchor="middle"
      >
        θ<tspan font-size="16" dy="4">1</tspan>
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineProps<{ showRays?: boolean }>();

interface Point {
  x: number;
  y: number;
}
const C: Point = { x: 410, y: 1300 };
const R_CENTER = 1085;
const R_INNER = 1054;
const R_OUTER = 1116;
const phiL = -Math.acos((62 - C.x) / R_CENTER);
const phiR = -Math.acos((770 - C.x) / R_CENTER);
const arcPath = (radius: number): string => {
  const start = { x: C.x + radius * Math.cos(phiL), y: C.y + radius * Math.sin(phiL) };
  const end = { x: C.x + radius * Math.cos(phiR), y: C.y + radius * Math.sin(phiR) };
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
};

interface Hit {
  t: number;
  radius: number;
}

interface Segment {
  from: Point;
  to: Point;
}

interface Trace {
  points: Point[];
  segments: Segment[];
  exit: Point;
  outgoingEnd: Point;
  normalStart: Point;
  normalEnd: Point;
  angleArc: string;
  angleLabel: Point;
}

const cross = (a: Point, b: Point): number => a.x * b.y - a.y * b.x;

const closestHit = (p: Point, direction: Point, currentRadius: number): Hit | null => {
  const oc = { x: p.x - C.x, y: p.y - C.y };
  let hit: Hit | null = null;
  for (const radius of [R_INNER, R_OUTER]) {
    if (Math.abs(radius - currentRadius) < 0.5) continue;
    const b = oc.x * direction.x + oc.y * direction.y;
    const c = oc.x * oc.x + oc.y * oc.y - radius * radius;
    const disc = b * b - c;
    if (disc <= 0) continue;
    const root = Math.sqrt(disc);
    for (const t of [-b - root, -b + root]) if (t > 1e-5 && (hit == null || t < hit.t)) hit = { t, radius };
  }
  return hit;
};

const reflected = (direction: Point, normalOut: Point): Point => {
  const dot = direction.x * normalOut.x + direction.y * normalOut.y;
  return { x: direction.x - 2 * dot * normalOut.x, y: direction.y - 2 * dot * normalOut.y };
};

const traceCore = (): Point[] => {
  const startRadius = 1090;
  let p: Point = { x: C.x + startRadius * Math.cos(phiL), y: C.y + startRadius * Math.sin(phiL) };
  let direction: Point = { x: 1, y: 0 };
  let currentRadius = startRadius;
  const points: Point[] = [{ ...p }];
  for (let bounce = 0; bounce < 12; bounce++) {
    const hit = closestHit(p, direction, currentRadius);
    const endFaceDirection = { x: Math.cos(phiR), y: Math.sin(phiR) };
    const tExit = cross({ x: C.x - p.x, y: C.y - p.y }, endFaceDirection) / cross(direction, endFaceDirection);
    if (tExit > 1e-5 && (hit == null || tExit < hit.t)) {
      const exit = { x: p.x + tExit * direction.x, y: p.y + tExit * direction.y };
      points.push(exit);
      break;
    }
    if (hit == null) break;
    p = { x: p.x + hit.t * direction.x, y: p.y + hit.t * direction.y };
    points.push({ ...p });
    const radial = { x: (p.x - C.x) / hit.radius, y: (p.y - C.y) / hit.radius };
    const normalOut = hit.radius === R_OUTER ? radial : { x: -radial.x, y: -radial.y };
    direction = reflected(direction, normalOut);
    currentRadius = hit.radius;
  }
  return points;
};

const annotateTrace = (points: Point[]): Trace => {
  const exit = points[points.length - 1];
  const finalSegment = { x: exit.x - points[points.length - 2].x, y: exit.y - points[points.length - 2].y };
  const finalLength = Math.hypot(finalSegment.x, finalSegment.y);
  const ux = finalSegment.x / finalLength;
  const uy = finalSegment.y / finalLength;
  const outgoingEnd = { x: exit.x + 50 * ux, y: exit.y + 50 * uy };
  const segments = points.slice(0, -1).map((from, index) => ({ from, to: points[index + 1] }));
  const [, p1] = points;
  const radial = { x: (p1.x - C.x) / R_INNER, y: (p1.y - C.y) / R_INNER };
  const normalIntoClad = { x: -radial.x, y: -radial.y };
  const normalStart = { x: p1.x - 52 * radial.x, y: p1.y - 52 * radial.y };
  const normalEnd = { x: p1.x + 58 * normalIntoClad.x, y: p1.y + 58 * normalIntoClad.y };
  const incomingDir = { x: p1.x - points[0].x, y: p1.y - points[0].y };
  const inLen = Math.hypot(incomingDir.x, incomingDir.y);
  incomingDir.x /= inLen;
  incomingDir.y /= inLen;
  const normalAngle = Math.atan2(normalIntoClad.y, normalIntoClad.x);
  const incidentAngle = Math.acos(Math.max(-1, Math.min(1, incomingDir.x * normalIntoClad.x + incomingDir.y * normalIntoClad.y)));
  const arcRadius = 31;
  const arcStart = { x: p1.x + arcRadius * incomingDir.x, y: p1.y + arcRadius * incomingDir.y };
  const arcEnd = { x: p1.x + arcRadius * normalIntoClad.x, y: p1.y + arcRadius * normalIntoClad.y };
  const angleArc = ((): string => {
    const crossValue = cross(incomingDir, normalIntoClad);
    const sweep = crossValue < 0 ? 0 : 1;
    return `M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 ${sweep} ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`;
  })();
  const midAngle = normalAngle - incidentAngle / 2;
  const labelRadius = 58;
  const angleLabel = { x: p1.x + labelRadius * Math.cos(midAngle), y: p1.y + labelRadius * Math.sin(midAngle) + 7 };
  return { points, segments, exit, outgoingEnd, normalStart, normalEnd, angleArc, angleLabel };
};

const trace = computed(() => annotateTrace(traceCore()));
</script>
