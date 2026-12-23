<!-- 第 11 页：自由膨胀的微观态——4 个分子在 A/B 两室共 2^4=16 种，按“B 中分子数”分组；原状态只有 1 种 -->
<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const A_POS = [
  [20, 15],
  [32, 15],
  [20, 31],
  [32, 31],
];
const B_POS = [
  [64, 15],
  [76, 15],
  [64, 31],
  [76, 31],
];
const X0 = 126;
const Y0 = 40;

interface Dot {
  x: number;
  y: number;
  side: "A" | "B";
}

interface Cell {
  x: number;
  dots: Dot[];
  initial: boolean;
}

const rows = [0, 1, 2, 3, 4].map((k) => {
  const masks: number[] = [];
  for (let mask = 0; mask < 16; mask += 1) {
    let count = 0;
    for (let j = 0; j < 4; j += 1) if (Math.floor(mask / 2 ** j) % 2 === 1) count += 1;
    if (count === k) masks.push(mask);
  }
  const offset = (6 - masks.length) / 2;
  const cells: Cell[] = masks.map((mask, i) => {
    let na = 0;
    let nb = 0;
    const dots: Dot[] = [];
    for (let j = 0; j < 4; j += 1) {
      if (Math.floor(mask / 2 ** j) % 2 === 1) {
        const p = B_POS[nb];
        nb += 1;
        dots.push({ x: p[0], y: p[1], side: "B" });
      } else {
        const p = A_POS[na];
        na += 1;
        dots.push({ x: p[0], y: p[1], side: "A" });
      }
    }
    return { x: X0 + (i + offset) * 112, dots, initial: mask === 0 };
  });
  return { k, count: masks.length, y: Y0 + k * 56, cells };
});
</script>

<template>
  <svg viewBox="0 0 840 332" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-cell`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1e293b" stop-opacity="0.68" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient :id="`${uid}-initial`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="1" stop-color="#b45309" stop-opacity="0.14" />
      </linearGradient>
      <radialGradient :id="`${uid}-sky`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#3b82f6" />
      </radialGradient>
      <radialGradient :id="`${uid}-blue`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-gold`">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#d97706" />
      </radialGradient>
      <radialGradient :id="`${uid}-dot-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.24" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g v-if="step === 0">
      <text x="420" y="80" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">自由膨胀前：4 个分子都挤在 A 室</text>
      <rect x="210" y="100" width="420" height="140" rx="18" :fill="paint('cell')" stroke="var(--c-line)" stroke-width="2" />
      <line x1="420" y1="108" x2="420" y2="232" stroke="var(--c-line)" stroke-width="2" stroke-dasharray="7 6" />
      <text x="250" y="132" font-size="16" fill="var(--c-text)">A</text>
      <text x="570" y="132" text-anchor="end" font-size="16" fill="var(--c-text-dim)">B（真空）</text>
      <g v-for="n in 4" :key="n">
        <circle :cx="270 + (n - 1) * 34" :cy="176" r="15" :fill="paint('dot-halo')" />
        <circle :cx="270 + (n - 1) * 34" :cy="176" r="7" :fill="paint('sky')" />
      </g>
      <text x="420" y="286" text-anchor="middle" font-size="16" fill="var(--c-accent)">此时只有 1 种微观态</text>
    </g>
    <g v-else>
      <text x="12" y="24" font-size="14" fill="var(--c-text-dim)">在 B 中的分子数</text>
      <text x="420" y="24" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">每格：左 A · 右 B，4 个圆点代表 4 个分子</text>
      <text x="828" y="24" text-anchor="end" font-size="14" fill="var(--c-text-dim)">微观态数</text>
      <g v-for="row in rows" :key="row.k" :opacity="step >= 2 && row.k !== 0 ? 0.32 : 1">
        <text x="12" :y="row.y + 29" font-size="15" fill="var(--c-text)">{{ row.k }} 个</text>
        <text x="828" :y="row.y + 29" text-anchor="end" font-size="15" fill="var(--c-accent)" font-weight="700">{{ row.count }} 种</text>
        <g v-for="(cell, ci) in row.cells" :key="ci">
          <rect
            :x="cell.x"
            :y="row.y"
            width="102"
            height="46"
            rx="8"
            :fill="cell.initial && step >= 2 ? paint('initial') : paint('cell')"
            :stroke="cell.initial && step >= 2 ? 'var(--c-accent)' : 'var(--c-line)'"
            :stroke-width="cell.initial && step >= 2 ? 2.4 : 1.2"
          />
          <line :x1="cell.x + 51" :y1="row.y + 5" :x2="cell.x + 51" :y2="row.y + 41" stroke="var(--c-line)" stroke-width="1" stroke-dasharray="3 4" />
          <circle
            v-for="(dot, di) in cell.dots"
            :key="di"
            :cx="cell.x + dot.x"
            :cy="row.y + dot.y"
            r="3.7"
            :fill="cell.initial && step >= 2 ? paint('gold') : dot.side === 'B' ? paint('blue') : paint('sky')"
          />
        </g>
      </g>
      <text v-if="step >= 2 && rows[0].cells[0]" :x="rows[0].cells[0].x + 116" :y="rows[0].y + 29" font-size="15" fill="var(--c-accent)" font-weight="700">
        ← 原来的状态：只有这 1 种
      </text>
    </g>
  </svg>
</template>
