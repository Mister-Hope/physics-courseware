<!-- 第 2、3 页：水平弹簧振子示意图；x 为归一化位移（-1~1，向右为正），showForce 时在球心画回复力 -->
<script setup lang="ts">
import { computed, useId } from "vue";

const {
  x = null,
  side = "right",
  showForce = false,
  showX = false,
  showPoints = true,
} = defineProps<{
  /** 相对平衡位置的位移（以振幅 A 为单位） */
  x?: number | null;
  /** 不传 x 时，按 side 取 P 点（右）或 Q 点（左） */
  side?: "left" | "right";
  showForce?: boolean;
  showX?: boolean;
  showPoints?: boolean;
}>();
const uid = useId();

const EQ_X = 250;
const AMP_X = 96;
const BALL_Y = 96;
const BALL_R = 18;
const WALL_X = 28;

const pos = computed((): number => x ?? (side === "left" ? -0.72 : 0.72));
const ballX = computed((): number => EQ_X + pos.value * AMP_X);
const sign = computed((): number => Math.sign(pos.value));
const pointLabel = computed((): string => (sign.value < 0 ? "Q" : "P"));

const springPath = computed((): string => {
  const start = WALL_X + 2;
  const end = ballX.value - BALL_R - 3;
  const coils = 12;
  const amp = 10;
  const parts: string[] = [`M ${start} ${BALL_Y}`];

  for (let i = 1; i < coils; i += 1) {
    const px = start + ((end - start) * i) / coils;
    const py = BALL_Y + (i % 2 === 0 ? -amp : amp);
    parts.push(`L ${px.toFixed(1)} ${py}`);
  }

  parts.push(`L ${end.toFixed(1)} ${BALL_Y}`);
  return parts.join(" ");
});

const forceLen = computed((): number => Math.max(30, Math.abs(pos.value) * AMP_X * 0.95));
const forceTo = computed((): { x: number; y: number } => ({
  x: ballX.value - sign.value * forceLen.value,
  y: BALL_Y,
}));
const forceLabelX = computed((): number => ballX.value - sign.value * forceLen.value * 0.5);
const xMid = computed((): number => (EQ_X + ballX.value) / 2);
</script>

<template>
  <svg viewBox="0 0 480 232" class="em-spring-svg" role="img" aria-label="水平弹簧振子示意图">
    <defs>
      <linearGradient :id="`so23-${uid}-metal`" x1="0" x2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient :id="`so23-${uid}-spring`" x1="0" x2="1">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <radialGradient :id="`so23-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`so23-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="28" y1="96" x2="466" y2="96" stroke="var(--c-border)" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.5" />
    <SurfaceHatch :from="{ x: WALL_X, y: 62 }" :to="{ x: WALL_X, y: 130 }" side="left" />
    <rect x="18" y="62" width="10" height="68" rx="2" :fill="`url(#so23-${uid}-metal)`" opacity="0.9" />
    <rect x="20.2" y="65" width="2.2" height="62" rx="1.1" fill="#e2e8f0" opacity="0.5" />
    <path :d="springPath" fill="none" :stroke="`url(#so23-${uid}-spring)`" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <g stroke="var(--c-text-mute)" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.6">
      <line x1="250" y1="42" x2="250" y2="72" />
      <line x1="250" y1="120" x2="250" y2="142" />
    </g>
    <CourseArrow v-if="showForce && Math.abs(pos) > 0.02" :from="{ x: ballX, y: BALL_Y }" :to="forceTo" stroke="var(--c-danger)" stroke-width="3.2" />
    <text
      v-if="showForce && Math.abs(pos) > 0.02"
      :x="forceLabelX"
      :y="BALL_Y - 12"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="24"
      fill="var(--c-danger)"
    >
      F
    </text>
    <ellipse :cx="ballX" :cy="96 + BALL_R + 3" :rx="BALL_R * 0.9" ry="4" fill="#000" opacity="0.38" />
    <circle :cx="ballX" cy="96" :r="BALL_R + 14" :fill="`url(#so23-${uid}-glow)`" />
    <circle :cx="ballX" cy="96" :r="BALL_R" :fill="`url(#so23-${uid}-ball)`" stroke="#fde68a" stroke-width="1.8" />
    <ellipse :cx="ballX - 6" cy="88" rx="8" ry="4.5" :transform="`rotate(-24 ${ballX} 96)`" fill="#fff" opacity="0.5" />
    <text x="250" y="166" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text-dim)">O</text>
    <text v-if="showPoints" :x="ballX" y="166" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent)">
      {{ pointLabel }}
    </text>
    <CourseArrow v-if="showX && Math.abs(pos) > 0.02" :from="{ x: EQ_X, y: 196 }" :to="{ x: ballX, y: 196 }" stroke="var(--c-physics)" stroke-width="2.4" />
    <text
      v-if="showX && Math.abs(pos) > 0.02"
      :x="xMid"
      y="222"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="22"
      fill="var(--c-physics)"
    >
      x
    </text>
  </svg>
</template>

<style scoped>
.em-spring-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
