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
  <svg viewBox="40 20 420 300" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="转盘俯视图：同一转盘上半径不同的 A、B 两物块">
    <defs>
      <radialGradient id="tcDisc" cx="42%" cy="36%" r="70%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.16" />
        <stop offset="52%" stop-color="var(--c-neutral-700)" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#020617" stop-opacity="0.6" />
      </radialGradient>
      <linearGradient id="tcRim" x1="60" y1="60" x2="420" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="48%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-300)" />
      </linearGradient>
      <radialGradient id="tcBlock" cx="35%" cy="30%" r="82%">
        <stop offset="0%" stop-color="#fff3d1" />
        <stop offset="45%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="#b97f24" />
      </radialGradient>
    </defs>
    <!-- 转盘投影 + 盘面渐变 + 金属盘缘 -->
    <circle :cx="O.x" :cy="O.y + 4" r="128" fill="#020617" opacity="0.42" />
    <circle :cx="O.x" :cy="O.y" r="126" fill="url(#tcDisc)" stroke="url(#tcRim)" stroke-width="2.4" />
    <circle :cx="O.x" :cy="O.y" r="117" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="2 7" opacity="0.18" />
    <circle :cx="O.x" :cy="O.y" r="126" fill="none" stroke="var(--c-velocity)" stroke-width="8" opacity="0.1" />
    <!-- 转向弧：暖金柔光 + 主弧 + 箭头 -->
    <path d="M 197.6 47.3 A 126 126 0 0 1 292.5 59.7" fill="none" stroke="var(--c-accent)" stroke-width="9" opacity="0.16" stroke-linecap="round" />
    <path d="M 197.6 47.3 A 126 126 0 0 1 292.5 59.7" fill="none" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
    <path d="M 300.3 64.2 L 287.5 62.9 L 293.5 54.5 Z" fill="var(--c-accent-light)" />
    <text
      x="252"
      y="34"
      font-family="KaTeX_Main"
      font-size="17"
      fill="var(--c-accent-light)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      匀速转动
    </text>
    <circle :cx="O.x" :cy="O.y" r="9" fill="var(--c-accent)" opacity="0.2" />
    <circle :cx="O.x" :cy="O.y" r="5" fill="var(--c-bg-soft)" stroke="var(--c-neutral-200)" stroke-width="1.4" />
    <circle :cx="O.x" :cy="O.y" r="2.2" fill="var(--c-neutral-200)" />
    <text :x="O.x - 12" :y="O.y + 22" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-neutral-300)" text-anchor="end">O</text>
    <line :x1="O.x" :y1="O.y" :x2="A.x" :y2="A.y" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.75" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.75" />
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
    <!-- 物块：投影 + 立体暖金块 + 上沿高光 -->
    <rect :x="A.x - 11" :y="A.y - 7" width="22" height="22" rx="5" fill="#020617" opacity="0.45" />
    <rect :x="A.x - 11" :y="A.y - 11" width="22" height="22" rx="5" fill="url(#tcBlock)" stroke="var(--c-accent-light)" stroke-width="1.8" />
    <rect :x="A.x - 7.5" :y="A.y - 8" width="15" height="2.4" rx="1.2" fill="#ffffff" opacity="0.5" />
    <rect :x="B.x - 11" :y="B.y - 7" width="22" height="22" rx="5" fill="#020617" opacity="0.45" />
    <rect :x="B.x - 11" :y="B.y - 11" width="22" height="22" rx="5" fill="url(#tcBlock)" stroke="var(--c-accent-light)" stroke-width="1.8" />
    <rect :x="B.x - 7.5" :y="B.y - 8" width="15" height="2.4" rx="1.2" fill="#ffffff" opacity="0.5" />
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
