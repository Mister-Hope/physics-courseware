<!-- 4.3 第 6 页：双缝到屏的几何关系，d、l、x 按可选尺度绘制，θ 由中点光线准确确定；辅助线随推导出现 -->
<template>
  <svg viewBox="0 0 760 372" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="110" y1="178" x2="530" y2="178" stroke="var(--c-text-mute)" stroke-width="2" stroke-dasharray="8 7" opacity="0.65" />
    <g fill="var(--c-text-dim)" opacity="0.72">
      <rect x="98" y="58" width="12" :height="S1.y - 58 - 5" rx="3" />
      <rect x="98" :y="S1.y + 5" width="12" :height="S2.y - S1.y - 10" />
      <rect x="98" :y="S2.y + 5" width="12" :height="308 - S2.y" rx="3" />
    </g>
    <rect x="530" y="48" width="14" height="262" rx="4" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <CourseArrow :from="S1" :to="P1" stroke="var(--c-accent-light)" :stroke-width="3.1" />
    <CourseArrow :from="S2" :to="P1" stroke="var(--c-accent)" :stroke-width="3.1" />
    <g :style="{ visibility: step >= 1 ? 'visible' : 'hidden' }">
      <line :x1="center.x" :y1="center.y" :x2="P1.x" :y2="P1.y" stroke="var(--c-physics-light)" stroke-width="2.4" stroke-dasharray="8 6" opacity="0.9" />
      <polyline :points="arcPoints" fill="none" stroke="var(--c-physics-light)" stroke-width="3" stroke-linecap="round" />
      <text x="170" y="170" font-size="34" fill="var(--c-physics-light)" font-family="KaTeX_Math" font-style="italic">θ</text>
    </g>
    <circle :cx="P1.x" :cy="P1.y" r="6" fill="var(--c-accent-light)" />
    <circle :cx="P0.x" :cy="P0.y" r="6" fill="var(--c-accent-light)" />
    <text x="38" :y="S1.y + 11" font-size="34" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">
      S<tspan dy="8" font-size="22">1</tspan>
    </text>
    <text x="38" :y="S2.y + 11" font-size="34" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">
      S<tspan dy="8" font-size="22">2</tspan>
    </text>
    <text x="556" :y="P1.y + 5" font-size="34" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">P<tspan dy="8" font-size="22">1</tspan></text>
    <text x="556" :y="P0.y + 11" font-size="34" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">P<tspan dy="8" font-size="22">0</tspan></text>
    <text x="548" y="305" font-size="34" fill="var(--c-text-dim)">屏</text>
    <g stroke="var(--c-text)" stroke-width="1.8" opacity="0.8">
      <line x1="66" :y1="S1.y" x2="66" :y2="S2.y" />
      <line x1="57" :y1="S1.y" x2="75" :y2="S1.y" />
      <line x1="57" :y1="S2.y" x2="75" :y2="S2.y" />
      <line x1="110" y1="342" x2="530" y2="342" />
      <line x1="110" y1="333" x2="110" y2="351" />
      <line x1="530" y1="333" x2="530" y2="351" />
      <line x1="600" :y1="P1.y" x2="600" :y2="P0.y" />
      <line x1="591" :y1="P1.y" x2="609" :y2="P1.y" />
      <line x1="591" :y1="P0.y" x2="609" :y2="P0.y" />
    </g>
    <text x="52" y="188" font-size="34" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">d</text>
    <text x="320" y="331" font-size="34" fill="var(--c-text)" text-anchor="middle" font-family="KaTeX_Math" font-style="italic">l</text>
    <text x="616" y="138" font-size="34" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">x</text>
  </svg>
</template>

<script setup lang="ts">
interface Point {
  x: number;
  y: number;
}

const { step = 0 } = defineProps<{ step?: number }>();

const centerY = 178;
const d = 32;
const L = 420;
const slitX = 110;
const screenX = slitX + L;
const x = 92;
const S1: Point = { x: slitX, y: centerY - d / 2 };
const S2: Point = { x: slitX, y: centerY + d / 2 };
const center: Point = { x: slitX, y: centerY };
const P0: Point = { x: screenX, y: centerY };
const P1: Point = { x: screenX, y: centerY - x };

const theta = Math.atan2(centerY - P1.y, P1.x - center.x);
const arcRadius = 47;
const arcPoints: string = Array.from({ length: 13 }, (_, index) => {
  const angle = (-theta * index) / 12;
  return `${(center.x + arcRadius * Math.cos(angle)).toFixed(1)},${(center.y + arcRadius * Math.sin(angle)).toFixed(1)}`;
}).join(" ");
</script>
