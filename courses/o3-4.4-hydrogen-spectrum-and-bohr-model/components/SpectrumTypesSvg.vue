<!-- 4.4 P3：三种光源的光谱对比——白炽灯连续谱、氢与钠的线状谱（波长按 400–700 nm 真实线性映射，字号已放大） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

/** 里德伯常量，单位 m⁻¹ */
const RYDBERG = 1.097e7;

/** 可见光波长范围与谱带横向映射：400–700 nm → x 150–835 */
const X_MIN = 150;
const X_MAX = 835;
const LAMBDA_MIN = 400;
const LAMBDA_MAX = 700;

/** 由巴耳末公式算波长，单位 nm */
const wavelength = (n: number): number => 1e9 / (RYDBERG * (1 / 4 - 1 / n ** 2));

/** 波长 → 谱带横坐标 */
const xOf = (lambda: number): number => X_MIN + ((lambda - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * (X_MAX - X_MIN);

/** 生成一条谱线的绘图数据 */
const spectralLine = (n: number, color: string): { n: number; color: string; x: number } => ({
  n,
  color,
  x: xOf(wavelength(n)),
});

/** 氢原子可见光四条谱线：n → 2 的跃迁 */
const hydrogenLines = [
  spectralLine(3, "var(--c-danger)"),
  spectralLine(4, "var(--c-physics)"),
  spectralLine(5, "var(--c-accent-2)"),
  spectralLine(6, "var(--c-hint-important)"),
];

/** 钠原子特征谱线（黄光 589 nm，双线在分辨率下并作一条） */
const sodiumX = xOf(589);

/** 刻度位置（nm）：400、500、600、700 */
const TICKS: { lambda: number; anchor: "start" | "middle" | "end" }[] = [
  { lambda: 400, anchor: "start" },
  { lambda: 500, anchor: "middle" },
  { lambda: 600, anchor: "middle" },
  { lambda: 700, anchor: "end" },
];
</script>

<template>
  <svg viewBox="0 0 900 252" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-continuous`" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stop-color="#8b5cf6" />
        <stop offset="18%" stop-color="#3b82f6" />
        <stop offset="38%" stop-color="#22c55e" />
        <stop offset="55%" stop-color="#eab308" />
        <stop offset="72%" stop-color="#f97316" />
        <stop offset="88%" stop-color="#ef4444" />
        <stop offset="100%" stop-color="#b91c1c" />
      </linearGradient>
      <linearGradient :id="`${uid}-shine`" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.14" />
        <stop offset="0.4" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <filter :id="`${uid}-glow`" x="-10%" y="-80%" width="120%" height="260%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter :id="`${uid}-line-glow`" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
    </defs>
    <text x="140" y="57" text-anchor="end" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text)">白炽灯 · 连续谱</text>
    <rect x="150" y="30" width="685" height="40" rx="4" :fill="paint('continuous')" opacity="0.55" :filter="paint('glow')" />
    <rect x="150" y="30" width="685" height="40" rx="4" :fill="paint('continuous')" opacity="0.92" />
    <rect x="150" y="30" width="685" height="40" rx="4" :fill="paint('shine')" />
    <text x="140" y="113" text-anchor="end" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text)">氢原子 · 线状谱</text>
    <rect x="150" y="86" width="685" height="40" rx="4" fill="var(--c-bg-soft)" stroke="var(--c-border)" />
    <g v-for="line in hydrogenLines" :key="line.n">
      <rect :x="line.x - 11" y="91" :width="22" height="30" rx="9" :fill="line.color" opacity="0.32" :filter="paint('line-glow')" />
      <rect :x="line.x - 6" y="93" :width="12" height="26" rx="5" :fill="line.color" opacity="0.2" />
      <rect :x="line.x - 2" y="93" :width="4" height="26" rx="2" :fill="line.color" />
      <rect :x="line.x - 0.8" y="97" :width="1.6" height="18" rx="0.8" fill="#ffffff" opacity="0.42" />
    </g>
    <text x="140" y="173" text-anchor="end" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text)">钠原子 · 线状谱</text>
    <rect x="150" y="146" width="685" height="40" rx="4" fill="var(--c-bg-soft)" stroke="var(--c-border)" />
    <rect :x="sodiumX - 12" y="151" width="24" height="30" rx="10" fill="var(--c-accent)" opacity="0.34" :filter="paint('line-glow')" />
    <rect :x="sodiumX - 7" y="153" width="14" height="26" rx="6" fill="var(--c-accent)" opacity="0.22" />
    <rect :x="sodiumX - 2.5" y="153" width="5" height="26" rx="2.5" fill="var(--c-accent)" />
    <rect :x="sodiumX - 0.8" y="158" width="1.6" height="16" rx="0.8" fill="#ffffff" opacity="0.45" />
    <line x1="150" y1="206" x2="835" y2="206" stroke="var(--c-border)" stroke-width="1" />
    <g v-for="tick in TICKS" :key="tick.lambda">
      <line :x1="xOf(tick.lambda)" y1="200" :x2="xOf(tick.lambda)" y2="208" stroke="var(--c-border)" stroke-width="1" />
      <text :x="xOf(tick.lambda)" y="237" :text-anchor="tick.anchor" font-family="KaTeX_Main" font-size="15" fill="var(--c-text-dim)">
        {{ tick.lambda }} nm
      </text>
    </g>
  </svg>
</template>
