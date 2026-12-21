<!-- 第 9 页：斜面上的弹簧振子；showForces 显示 mg、F_N、弹簧力与 mg sinθ，showDisplacement 显示 O 与 x -->
<script setup lang="ts">
const { showForces = false, showDisplacement = false } = defineProps<{
  showForces?: boolean;
  showDisplacement?: boolean;
}>();

const A = { x: 38, y: 58 };
const B = { x: 420, y: 272 };
const DX = B.x - A.x;
const DY = B.y - A.y;
const LEN = Math.hypot(DX, DY);
const UX = DX / LEN;
const UY = DY / LEN;
const NX = UY;
const NY = -UX;
const BALL_R = 20;

const pointOnIncline = (t: number): { x: number; y: number } => ({ x: A.x + DX * t, y: A.y + DY * t });

const support = pointOnIncline(0.08);
const equilibrium = pointOnIncline(0.55);
const ballOnLine = pointOnIncline(0.68);
const ball = { x: ballOnLine.x + NX * BALL_R, y: ballOnLine.y + NY * BALL_R };
const springEnd = ballOnLine;
const springPath = ((): string => {
  const coils = 12;
  const amp = 8;
  const parts: string[] = [`M ${support.x.toFixed(1)} ${support.y.toFixed(1)}`];
  for (let i = 1; i < coils; i += 1) {
    const t = i / coils;
    const px = support.x + (springEnd.x - support.x) * t + NX * (i % 2 === 0 ? amp : -amp);
    const py = support.y + (springEnd.y - support.y) * t + NY * (i % 2 === 0 ? amp : -amp);
    parts.push(`L ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  parts.push(`L ${springEnd.x.toFixed(1)} ${springEnd.y.toFixed(1)}`);
  return parts.join(" ");
})();
const angleDeg = (Math.atan2(DY, DX) * 180) / Math.PI;
const xOffset = -30;
const xFrom = { x: equilibrium.x + NX * xOffset, y: equilibrium.y + NY * xOffset };
const xTo = { x: ballOnLine.x + NX * xOffset, y: ballOnLine.y + NY * xOffset };
const forceMgTo = { x: ball.x, y: ball.y + 84 };
const forceNTo = { x: ball.x + NX * 62, y: ball.y + NY * 62 };
const forceSpringTo = { x: ball.x - UX * 70, y: ball.y - UY * 70 };
const forceMgSinTo = { x: ball.x + UX * 60, y: ball.y + UY * 60 };
const angleArcTo = { x: B.x - 58 * UX, y: B.y - 58 * UY };
</script>

<template>
  <svg viewBox="0 0 460 310" class="em-incline-svg" role="img" aria-label="斜面上的弹簧振子示意图">
    <polygon :points="`${A.x},${A.y} ${B.x},${B.y} ${B.x},300 ${A.x},300`" fill="var(--c-surface)" opacity="0.45" />
    <SurfaceHatch :from="A" :to="B" side="left" />
    <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="var(--c-border-glow)" stroke-width="2" />
    <line :x1="B.x - 100" :y1="B.y" :x2="B.x" :y2="B.y" stroke="var(--c-text-mute)" stroke-width="1.2" stroke-dasharray="6 5" opacity="0.7" />
    <path
      :d="`M ${B.x - 58} ${B.y} A 58 58 0 0 0 ${angleArcTo.x.toFixed(1)} ${angleArcTo.y.toFixed(1)}`"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
    />
    <text :x="B.x - 38" :y="B.y - 12" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text-dim)">θ</text>
    <g :transform="`rotate(${angleDeg} ${support.x} ${support.y})`">
      <rect :x="support.x - 6" :y="support.y - 24" width="12" height="48" rx="2" fill="var(--c-text-mute)" opacity="0.8" />
    </g>
    <path :d="springPath" fill="none" stroke="var(--c-accent-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <circle :cx="ball.x" :cy="ball.y" :r="BALL_R" fill="rgba(226, 168, 70, 0.22)" stroke="var(--c-accent)" stroke-width="2.4" />
    <circle :cx="ball.x - 6" :cy="ball.y - 7" r="4.5" fill="var(--c-accent)" opacity="0.55" />
    <g v-if="showForces">
      <CourseArrow :from="ball" :to="forceMgTo" stroke="var(--c-danger)" stroke-width="3.2" />
      <CourseArrow :from="ball" :to="forceNTo" stroke="var(--c-sky)" stroke-width="3" />
      <CourseArrow :from="ball" :to="forceSpringTo" stroke="var(--c-accent)" stroke-width="3.2" />
      <CourseArrow :from="ball" :to="forceMgSinTo" stroke="var(--c-text-dim)" stroke-width="2.2" stroke-dasharray="7 5" />
      <text :x="forceMgTo.x + 8" :y="forceMgTo.y + 4" text-anchor="start" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-danger)">
        mg
      </text>
      <text :x="forceNTo.x + 8" :y="forceNTo.y - 4" text-anchor="start" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-sky)">
        F<tspan font-family="KaTeX_Main" font-size="16" font-style="normal" dy="6">N</tspan>
      </text>
      <text
        :x="forceSpringTo.x - 6"
        :y="forceSpringTo.y - 6"
        text-anchor="end"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-accent)"
      >
        F<tspan font-family="KaTeX_Main" font-size="16" font-style="normal" dy="6">弹</tspan>
      </text>
      <text
        :x="forceMgSinTo.x + 6"
        :y="forceMgSinTo.y - 4"
        text-anchor="start"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-text-dim)"
      >
        mg<tspan font-family="KaTeX_Main" font-style="normal" font-size="20">sin</tspan><tspan font-family="KaTeX_Math" font-style="italic">θ</tspan>
      </text>
    </g>
    <g v-if="showForces || showDisplacement">
      <circle :cx="equilibrium.x" :cy="equilibrium.y" r="5" fill="var(--c-physics)" />
      <text
        :x="equilibrium.x - 8"
        :y="equilibrium.y + 26"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="22"
        fill="var(--c-physics)"
      >
        O
      </text>
    </g>
    <g v-if="showDisplacement">
      <CourseArrow :from="xFrom" :to="xTo" stroke="var(--c-physics)" stroke-width="2.4" />
      <text :x="xTo.x - 4" :y="xTo.y + 26" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-physics)">x</text>
    </g>
  </svg>
</template>

<style scoped>
.em-incline-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
