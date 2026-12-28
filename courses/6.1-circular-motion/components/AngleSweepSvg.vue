<script setup lang="ts">
/** 6.1 角速度（第 5 页）：半径 OA、OB 在 Δt 内扫过圆心角 Δθ，用 Δθ 与 Δt 之比描述绕圆心转动的快慢。 配色约定（与第 6 页一致）：角 Δθ 用蓝，A / B 两个关键点用暖金。 */
const { showSolved = false } = defineProps<{ showSolved?: boolean }>();

interface Pt {
  x: number;
  y: number;
}

const O = { x: 148, y: 142 };
const R = 100;
const toXY = (deg: number, r = R): Pt => {
  const a = (deg * Math.PI) / 180;
  return { x: O.x + r * Math.cos(a), y: O.y - r * Math.sin(a) };
};
const arcPath = (a1: number, a2: number, r: number, n = 30): string =>
  Array.from({ length: n + 1 }, (_, i) => {
    const p = toXY(a1 + ((a2 - a1) * i) / n, r);
    return `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join(" ");

const A = toXY(150);
const B = toXY(52);
const angleArc = arcPath(150, 52, 46);
/** 与第 6 页同样的“弧半径 46 + 标注半径 64”，两页观感一致 */
const thetaLabel = toXY(101, 64);
</script>

<template>
  <svg viewBox="42 36 214 212" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="asDisc" cx="50%" cy="45%" r="62%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.1" />
        <stop offset="72%" stop-color="var(--c-velocity)" stop-opacity="0.04" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.12" />
      </radialGradient>
      <radialGradient id="asBall" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="48%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </radialGradient>
    </defs>
    <circle :cx="O.x" :cy="O.y" :r="R" fill="url(#asDisc)" />
    <circle :cx="O.x" :cy="O.y" :r="R" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.32" />
    <line :x1="O.x" :y1="O.y" :x2="A.x" :y2="A.y" stroke="var(--c-velocity)" stroke-width="7" opacity="0.09" stroke-linecap="round" />
    <line :x1="O.x" :y1="O.y" :x2="A.x" :y2="A.y" stroke="currentColor" stroke-width="2" opacity="0.82" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-velocity)" stroke-width="7" opacity="0.09" stroke-linecap="round" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="currentColor" stroke-width="2" opacity="0.82" />
    <g v-if="showSolved">
      <circle :cx="O.x" :cy="O.y" :r="46" fill="var(--c-velocity)" opacity="0.07" />
      <path :d="angleArc" fill="none" stroke="var(--c-velocity)" stroke-width="10" opacity="0.16" stroke-linecap="round" />
      <path :d="angleArc" fill="none" stroke="var(--c-velocity-light)" stroke-width="3.2" stroke-linecap="round" />
      <text
        :x="thetaLabel.x"
        :y="thetaLabel.y"
        text-anchor="middle"
        font-size="17"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-velocity-light)"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        Δθ
      </text>
    </g>
    <circle :cx="A.x" :cy="A.y" r="11" fill="var(--c-accent)" opacity="0.24" />
    <circle :cx="A.x" :cy="A.y" r="5" fill="url(#asBall)" stroke="#ffffff" stroke-width="0.9" />
    <circle :cx="B.x" :cy="B.y" r="11" fill="var(--c-accent)" opacity="0.24" />
    <circle :cx="B.x" :cy="B.y" r="5" fill="url(#asBall)" stroke="#ffffff" stroke-width="0.9" />
    <circle :cx="O.x" :cy="O.y" r="6" fill="var(--c-bg-soft)" stroke="currentColor" stroke-width="1.2" opacity="0.9" />
    <circle :cx="O.x" :cy="O.y" r="2.6" fill="currentColor" opacity="0.9" />
    <text :x="O.x - 8" :y="O.y + 19" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="currentColor">O</text>
    <text :x="A.x - 18" :y="A.y + 13" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">A</text>
    <text :x="B.x + 9" :y="B.y + 11" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">B</text>
  </svg>
</template>
