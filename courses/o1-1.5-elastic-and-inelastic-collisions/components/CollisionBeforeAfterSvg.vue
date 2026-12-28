<script setup lang="ts">
/** 第 4 页（碰后粘在一起）：上排碰前、下排碰后。 左球金、右球青；粘在一起时画成相贴的两个球，碰后速度用箭头长度示意。 */
import { computed } from "vue";

const {
  v1 = 1,
  v2 = 0,
  v1p = 0.5,
  v2p = 0.5,
  stuck = false,
  stuckTex = "2m",
  showAfter = true,
} = defineProps<{
  v1?: number;
  v2?: number;
  v1p?: number;
  v2p?: number;
  stuck?: boolean;
  stuckTex?: string;
  showAfter?: boolean;
}>();

interface ArrowSpec {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  label: string;
  sub: string;
  lx: number;
  ly: number;
  anchor: "start" | "end";
}

interface ArrowOptions {
  cx: number;
  y: number;
  v: number;
  color: string;
  label: string;
  sub: string;
  gap: number;
}

const R = 28;
const X1 = 118;
const X2 = 318;
const X1A = 140;
const X2A = 310;
const Y1 = 82;
const Y2 = 194;
const STUCK_CX = 150;

const arrowLen = (v: number): number => Math.min(78, Math.max(30, Math.abs(v) * 70));

const makeArrow = ({ cx, y, v, color, label, sub, gap }: ArrowOptions): ArrowSpec | null => {
  if (!v) return null;

  const len = arrowLen(v);
  const x0 = v > 0 ? cx + gap : cx - gap;
  const x1 = v > 0 ? x0 + len : x0 - len;
  return {
    from: { x: x0, y },
    to: { x: x1, y },
    color,
    label,
    sub,
    lx: v > 0 ? x1 + 8 : x1 - 8,
    ly: y - 11,
    anchor: v > 0 ? "start" : "end",
  };
};

const beforeArrows = computed(() => {
  const list: ArrowSpec[] = [];
  const a = makeArrow({ cx: X1, y: Y1, v: v1, color: "var(--c-accent)", label: "v", sub: "1", gap: R + 8 });
  const b = makeArrow({ cx: X2, y: Y1, v: v2, color: "var(--c-physics)", label: "v", sub: "2", gap: R + 8 });
  if (a) list.push(a);
  if (b) list.push(b);
  return list;
});

const afterArrows = computed(() => {
  const list: ArrowSpec[] = [];
  if (!showAfter) return list;

  if (stuck) {
    const a = makeArrow({ cx: STUCK_CX, y: Y2, v: v1p, color: "var(--c-accent)", label: "v'", sub: "1", gap: 2 * R + 10 });
    if (a) list.push(a);
    return list;
  }

  const a = makeArrow({ cx: X1A, y: Y2, v: v1p, color: "var(--c-accent)", label: "v'", sub: "1", gap: R + 8 });
  const b = makeArrow({ cx: X2A, y: Y2, v: v2p, color: "var(--c-physics)", label: "v'", sub: "2", gap: R + 8 });
  if (a) list.push(a);
  if (b) list.push(b);
  return list;
});
</script>

<template>
  <svg viewBox="0 0 500 260" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="cba-gold" cx="34%" cy="28%" r="80%">
        <stop offset="0" stop-color="#fff3c4" />
        <stop offset="0.42" stop-color="#eab348" />
        <stop offset="1" stop-color="#9c5a12" />
      </radialGradient>
      <radialGradient id="cba-teal" cx="34%" cy="28%" r="80%">
        <stop offset="0" stop-color="#d5f6ff" />
        <stop offset="0.42" stop-color="#62c9f2" />
        <stop offset="1" stop-color="#1e6f9e" />
      </radialGradient>
    </defs>
    <text x="4" y="32" font-size="22" fill="var(--c-text-dim)">碰前</text>
    <line x1="40" y1="82" x2="486" y2="82" stroke="var(--c-border)" stroke-width="1.5" stroke-dasharray="5 7" />

    <circle :cx="X1" :cy="Y1" :r="R" fill="url(#cba-gold)" />
    <ellipse :cx="X1 - 8" :cy="Y1 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${X1 - 8} ${Y1 - 8})`" />
    <circle :cx="X2" :cy="Y1" :r="R" fill="url(#cba-teal)" />
    <ellipse :cx="X2 - 8" :cy="Y1 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${X2 - 8} ${Y1 - 8})`" />
    <text :x="X1" :y="Y1 + R + 24" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)" text-anchor="middle">
      m<tspan font-size="14" dy="5">1</tspan>
    </text>
    <text :x="X2" :y="Y1 + R + 24" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-physics)" text-anchor="middle">
      m<tspan font-size="14" dy="5">2</tspan>
    </text>
    <text v-if="v2 === 0" :x="X2" :y="Y1 - 42" font-size="22" fill="var(--c-text-dim)" text-anchor="middle">静止</text>

    <g v-if="showAfter" class="cba-after">
      <text x="4" y="158" font-size="22" fill="var(--c-text-dim)">碰后</text>
      <line x1="40" y1="194" x2="486" y2="194" stroke="var(--c-border)" stroke-width="1.5" stroke-dasharray="5 7" />
      <template v-if="stuck">
        <circle :cx="STUCK_CX - R" :cy="Y2" :r="R" fill="url(#cba-gold)" />
        <circle :cx="STUCK_CX + R" :cy="Y2" :r="R" fill="url(#cba-teal)" />
        <ellipse :cx="STUCK_CX - R - 8" :cy="Y2 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${STUCK_CX - R - 8} ${Y2 - 8})`" />
        <ellipse :cx="STUCK_CX + R - 8" :cy="Y2 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${STUCK_CX + R - 8} ${Y2 - 8})`" />
        <rect
          :x="STUCK_CX - 2 * R"
          :y="Y2 - R"
          :width="4 * R"
          :height="2 * R"
          :rx="R"
          fill="none"
          stroke="var(--c-text-dim)"
          stroke-width="1.2"
          opacity="0.5"
        />
        <text :x="STUCK_CX" :y="Y2 + 8" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="#0f1425" text-anchor="middle">
          {{ stuckTex }}
        </text>
      </template>
      <template v-else>
        <circle :cx="X1A" :cy="Y2" :r="R" fill="url(#cba-gold)" />
        <ellipse :cx="X1A - 8" :cy="Y2 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${X1A - 8} ${Y2 - 8})`" />
        <circle :cx="X2A" :cy="Y2" :r="R" fill="url(#cba-teal)" />
        <ellipse :cx="X2A - 8" :cy="Y2 - 8" rx="8.5" ry="5" fill="#fff" opacity="0.3" :transform="`rotate(-30 ${X2A - 8} ${Y2 - 8})`" />
      </template>
    </g>

    <CourseArrow
      v-for="(arrow, index) in beforeArrows"
      :key="`b-${index}`"
      :from="arrow.from"
      :to="arrow.to"
      :stroke="arrow.color"
      :stroke-width="3"
      :head-size="11"
    />
    <CourseArrow
      v-for="(arrow, index) in afterArrows"
      :key="`a-${index}`"
      :from="arrow.from"
      :to="arrow.to"
      :stroke="arrow.color"
      :stroke-width="3"
      :head-size="11"
    />

    <text
      v-for="(arrow, index) in [...beforeArrows, ...afterArrows]"
      :key="`l-${index}`"
      :x="arrow.lx"
      :y="arrow.ly"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="22"
      :fill="arrow.color"
      :text-anchor="arrow.anchor"
    >
      {{ arrow.label }}<tspan font-size="14" dy="5">{{ arrow.sub }}</tspan>
    </text>
  </svg>
</template>

<style scoped>
.cba-after {
  animation: cba-fade 0.3s ease-out both;
}

@keyframes cba-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
