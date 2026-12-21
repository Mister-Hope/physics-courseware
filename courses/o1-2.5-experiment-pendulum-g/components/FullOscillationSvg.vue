<!-- 第 5 页：一次全振动从 O 出发，到 B 再回 O，到 A 再回 O；第 1 击右半弧，第 2 击左半弧 -->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const R = 190;
const CX = 210;
const CY = 26;
const angle = (deg: number): number => (deg * Math.PI) / 180;
const at = (deg: number): { x: number; y: number } => ({
  x: CX + R * Math.sin(angle(deg)),
  y: CY + R * Math.cos(angle(deg)),
});

const A = at(-20);
const B = at(20);
const O = at(0);

const arcPath = (from: number, to: number): string => {
  const points: string[] = [];
  for (let deg = from; deg <= to; deg += 2) {
    const p = at(deg);
    points.push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")}`;
};

const rightArc = arcPath(0, 20);
const leftArc = arcPath(-20, 0);
</script>

<template>
  <svg viewBox="0 0 420 330" role="img" aria-label="一次全振动：O 到 B 回到 O，再到 A 回到 O">
    <rect x="150" y="8" width="120" height="12" rx="3" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="1.4" />
    <circle cx="210" cy="26" r="4" fill="var(--c-text-dim)" />
    <!-- 三条摆线 -->
    <line :x1="CX" :y1="CY" :x2="A.x" :y2="A.y" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.45" />
    <line :x1="CX" :y1="CY" :x2="B.x" :y2="B.y" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.45" />
    <line :x1="CX" :y1="CY" :x2="O.x" :y2="O.y" stroke="var(--c-text)" stroke-width="1.6" />
    <!-- 三个位置的摆球 -->
    <g>
      <circle :cx="A.x" :cy="A.y" r="17" fill="var(--c-accent)" opacity="0.12" />
      <circle :cx="A.x" :cy="A.y" r="14" fill="var(--c-accent)" opacity="0.85" />
      <circle :cx="B.x" :cy="B.y" r="17" fill="var(--c-accent)" opacity="0.12" />
      <circle :cx="B.x" :cy="B.y" r="14" fill="var(--c-accent)" opacity="0.85" />
      <circle :cx="O.x" :cy="O.y" r="17" fill="var(--c-accent)" opacity="0.12" />
      <circle :cx="O.x" :cy="O.y" r="14" fill="var(--c-accent)" opacity="0.85" />
    </g>
    <!-- 第 1 击：O 到 B 的半程 -->
    <path v-if="step >= 1" :d="rightArc" fill="none" stroke="var(--c-accent-2)" stroke-width="3.2" stroke-linecap="round" />
    <!-- 第 2 击：A 到 O 的半程 -->
    <path v-if="step >= 2" :d="leftArc" fill="none" stroke="var(--c-accent)" stroke-width="3.2" stroke-linecap="round" />
    <!-- 标注 -->
    <text :x="A.x - 26" :y="A.y + 8" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-text)" text-anchor="end">A</text>
    <text :x="B.x + 26" :y="B.y + 8" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-text)">B</text>
    <text :x="O.x" :y="O.y + 42" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-text)" text-anchor="middle">O</text>
    <text :x="O.x" :y="O.y + 70" font-size="18" fill="var(--c-text-dim)" text-anchor="middle">平衡位置</text>
  </svg>
</template>
