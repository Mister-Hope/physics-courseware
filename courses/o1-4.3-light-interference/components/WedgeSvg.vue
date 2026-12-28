<!-- 4.3 第 11 页：劈尖干涉——左为原来两张纸片，点击后并列显示抽去一张后的楔形与更疏的俯视条纹，原有图元不移动 -->
<template>
  <svg viewBox="0 0 660 304" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-wg-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-physics-light)" stop-opacity="0.52" />
        <stop offset="1" stop-color="var(--c-physics-light)" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient id="li-wg-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-physics)" stop-opacity="0.64" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient id="li-wg-fringe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff3c4" />
        <stop offset="0.45" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" />
      </linearGradient>
      <radialGradient id="li-wg-screen" cx="50%" cy="42%" r="80%">
        <stop offset="0" stop-color="var(--c-surface-solid)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" />
      </radialGradient>
      <filter id="li-wg-glow" x="-25%" y="-80%" width="150%" height="260%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
    </defs>
    <g v-for="panel in panels" :key="panel.key">
      <g :style="{ visibility: panel.apparatusVisible ? 'visible' : 'hidden' }">
        <text :x="panel.cx" y="38" font-size="28" font-weight="700" fill="var(--c-text)" text-anchor="middle">{{ panel.title }}</text>
        <polygon :points="panel.topPlate" fill="url(#li-wg-glass)" stroke="var(--c-physics-light)" stroke-width="2.2" stroke-linejoin="round" />
        <polyline :points="topEdge(panel.topPlate)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.52" />
        <rect :x="panel.offset + 24" y="170" width="262" height="14" rx="3" fill="url(#li-wg-base)" />
        <line
          :x1="panel.offset + 30"
          y1="171.6"
          :x2="panel.offset + 280"
          y2="171.6"
          stroke="#ffffff"
          stroke-width="1.4"
          stroke-linecap="round"
          opacity="0.28"
        />
        <rect
          v-for="(paper, index) in panel.papers"
          :key="index"
          :x="panel.offset + 252"
          :y="paper.y"
          width="26"
          :height="paper.height"
          rx="2"
          :fill="paper.fill"
          opacity="0.92"
          stroke="var(--c-bg-soft)"
          stroke-width="1.4"
        />
      </g>
      <g :style="{ visibility: panel.fringeVisible ? 'visible' : 'hidden' }">
        <text :x="panel.cx" y="221" font-size="27" :fill="panel.labelColor" text-anchor="middle">{{ panel.label }}</text>
        <rect :x="panel.offset + 42" y="232" width="226" height="50" rx="11" fill="url(#li-wg-screen)" stroke="var(--c-border)" stroke-width="1.6" />
        <g filter="url(#li-wg-glow)" opacity="0.55">
          <rect
            v-for="bar in panel.bars"
            :key="bar.k"
            :x="bar.x - bar.w / 2 - 1.5"
            y="238.5"
            :width="bar.w + 3"
            height="37"
            rx="3"
            fill="var(--c-accent-light)"
            :opacity="bar.opacity"
          />
        </g>
        <rect
          v-for="bar in panel.bars"
          :key="bar.k"
          :x="bar.x - bar.w / 2"
          y="240"
          :width="bar.w"
          height="34"
          rx="2.5"
          fill="url(#li-wg-fringe)"
          :opacity="bar.opacity"
        />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Paper {
  y: number;
  height: number;
  fill: string;
}

interface Bar {
  k: number;
  x: number;
  w: number;
  opacity: number;
}

interface Panel {
  key: string;
  offset: number;
  cx: number;
  title: string;
  apparatusVisible: boolean;
  topPlate: string;
  papers: Paper[];
  label: string;
  labelColor: string;
  fringeVisible: boolean;
  bars: Bar[];
}

const { step = 0 } = defineProps<{ step?: number }>();

const shift = (points: number[], offset: number): string => points.map((value, index) => (index % 2 === 0 ? value + offset : value)).join(" ");

const topEdge = (points: string): string => points.split(" ").slice(0, 4).join(" ");

const makeBars = (cx: number, spacing: number, width: number, maxK: number): Bar[] =>
  Array.from({ length: 2 * maxK + 1 }, (_, index) => {
    const k = index - maxK;
    return { k, x: cx + k * spacing, w: width, opacity: 0.96 - 0.04 * Math.abs(k) };
  });

const panels = computed<Panel[]>(() => [
  {
    key: "before",
    offset: 0,
    cx: 155,
    title: "原来：两张纸片",
    apparatusVisible: true,
    topPlate: shift([24, 156, 286, 94, 286, 106, 24, 168], 0),
    papers: [
      { y: 114, height: 28, fill: "var(--c-accent)" },
      { y: 142, height: 28, fill: "var(--c-accent-light)" },
    ],
    label: "原来看到的条纹",
    labelColor: "var(--c-text-dim)",
    fringeVisible: true,
    bars: makeBars(155, 16, 5, 6),
  },
  {
    key: "after",
    offset: 340,
    cx: 495,
    title: "抽去一张后",
    apparatusVisible: step >= 1,
    topPlate: shift([24, 156, 286, 126.08, 286, 138.08, 24, 168], 340),
    papers: [{ y: 142, height: 28, fill: "var(--c-accent-light)" }],
    label: "条纹变疏",
    labelColor: "var(--c-accent-light)",
    fringeVisible: step >= 3,
    bars: makeBars(495, 32, 6, 3),
  },
]);
</script>
