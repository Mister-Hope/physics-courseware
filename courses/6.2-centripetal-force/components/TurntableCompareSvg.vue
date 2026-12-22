<script setup lang="ts">
// 第 27 页：同一转盘上半径不同的 A、B 两物块（俯视）。
// showForces：画出物块随盘转动时受到的静摩擦力，均沿半径指向圆心。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const O = { x: 230, y: 168 };
const A = { x: 166.1, y: 144.7 };
const B = { x: 329.7, y: 121.5 };

const arrowToCenter = (p: { x: number; y: number }, length: number): { x: number; y: number } => {
  const dx = O.x - p.x;
  const dy = O.y - p.y;
  const len = Math.hypot(dx, dy);
  return { x: p.x + (dx / len) * length, y: p.y + (dy / len) * length };
};

const FA = arrowToCenter(A, 55);
const FB = arrowToCenter(B, 80);
</script>

<template>
  <svg viewBox="40 20 420 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <circle :cx="O.x" :cy="O.y" r="126" fill="color-mix(in srgb, var(--c-text-dim) 7%, transparent)" stroke="var(--c-neutral-500)" stroke-width="1.8" />
    <path d="M 197.6 47.3 A 126 126 0 0 1 292.5 59.7" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M 300.3 64.2 L 287.5 62.9 L 293.5 54.5 Z" fill="var(--c-text-dim)" />
    <text x="252" y="34" font-family="KaTeX_Main" font-size="17" fill="var(--c-text-dim)" text-anchor="middle">匀速转动</text>
    <circle :cx="O.x" :cy="O.y" r="3.6" fill="var(--c-text-dim)" />
    <text :x="O.x - 12" :y="O.y + 22" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text-dim)" text-anchor="end">O</text>
    <line :x1="O.x" :y1="O.y" :x2="A.x" :y2="A.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.65" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.65" />
    <text
      x="150"
      y="129"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      A
    </text>
    <text
      x="342"
      y="99"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      B
    </text>
    <text
      x="207"
      y="140"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="16"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <text x="207" y="145" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-text-dim)" text-anchor="middle">A</text>
    <text
      x="271"
      y="126"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="16"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <text x="271" y="131" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-text-dim)" text-anchor="middle">B</text>
    <rect
      :x="A.x - 11"
      :y="A.y - 11"
      width="22"
      height="22"
      rx="5"
      fill="color-mix(in srgb, var(--c-accent) 28%, transparent)"
      stroke="var(--c-accent)"
      stroke-width="1.8"
    />
    <rect
      :x="B.x - 11"
      :y="B.y - 11"
      width="22"
      height="22"
      rx="5"
      fill="color-mix(in srgb, var(--c-accent) 28%, transparent)"
      stroke="var(--c-accent)"
      stroke-width="1.8"
    />
    <g v-if="showForces">
      <CourseArrow :from="A" :to="FA" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="B" :to="FB" stroke="var(--c-physics)" :stroke-width="3.2" />
      <text
        x="230"
        y="260"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-physics)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text x="238" y="264" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-physics)" text-anchor="middle">f</text>
    </g>
  </svg>
</template>
