<!--
  第二课时：环形自耦调压器（自耦变压器最常见的一种实物形态）示意图 —— 俯视。
  环形铁芯上绕一整个绕组（绕组两端接电源），电刷沿绕组表面滑动、从绕组中引出一个可变抽头，
  转动中心转轴就连续改变接入的匝数 n2，所以输出电压可以连续调节。
-->
<script setup lang="ts">
import { computed } from "vue";

const cx = 210;
const cy = 140;
const rOut = 72;
const rIn = 34;

/** 绕组：沿环形铁芯均匀排布的一圈径向短线 */
const windingTicks = computed(() =>
  Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * Math.PI * 2 - Math.PI / 2;
    const r1 = rIn + 6;
    const r2 = rOut - 6;
    return {
      x1: cx + r1 * Math.cos(angle),
      y1: cy + r1 * Math.sin(angle),
      x2: cx + r2 * Math.cos(angle),
      y2: cy + r2 * Math.sin(angle),
    };
  }),
);

/** 电刷（滑动触头）在正上方；两条输入引线从绕组左下方的外缘引出、水平向左 */
const brushFoot = { x: cx, y: cy - rOut };
const brushTop = { x: cx, y: cy - rOut - 34 };
const tapOnRim = (deg: number): { x: number; y: number } => ({
  x: cx + rOut * Math.cos((deg * Math.PI) / 180),
  y: cy + rOut * Math.sin((deg * Math.PI) / 180),
});
const inLeadA = tapOnRim(155);
const inLeadB = tapOnRim(195);
</script>

<template>
  <svg viewBox="14 16 330 262" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 环形铁芯 -->
    <circle :cx="cx" :cy="cy" :r="rOut" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <circle :cx="cx" :cy="cy" :r="rIn" fill="var(--c-bg)" stroke="var(--c-text-dim)" stroke-width="1.8" />

    <!-- 绕组 -->
    <g stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round">
      <line v-for="(t, i) in windingTicks" :key="i" :x1="t.x1" :y1="t.y1" :x2="t.x2" :y2="t.y2" />
    </g>

    <!-- 转轴与电刷之间的连杆（跨过绕组表面） -->
    <line :x1="cx" :y1="cy" :x2="brushFoot.x" :y2="brushFoot.y" stroke="var(--c-physics)" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.65" />

    <!-- 中心转轴 / 旋钮 -->
    <circle :cx="cx" :cy="cy" r="16" fill="var(--c-surface-solid)" stroke="var(--c-accent)" stroke-width="2" />
    <line :x1="cx" :y1="cy" :x2="cx + 11" :y2="cy - 11" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />

    <!-- 电刷：触头压在绕组上，杆向上引出 -->
    <line :x1="brushFoot.x" :y1="brushFoot.y" :x2="brushTop.x" :y2="brushTop.y" stroke="var(--c-physics)" stroke-width="7" stroke-linecap="round" />
    <circle :cx="brushFoot.x" :cy="brushFoot.y" r="4.5" fill="var(--c-physics)" />

    <!-- 输出引线 -->
    <path :d="`M ${brushTop.x} ${brushTop.y} H 300`" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <circle cx="300" cy="34" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <text x="310" y="40" font-size="15" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">2</tspan>
    </text>

    <!-- 输入引线：绕组的两端 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round">
      <path :d="`M ${inLeadA.x} ${inLeadA.y} H 70`" />
      <path :d="`M ${inLeadB.x} ${inLeadB.y} H 70`" />
    </g>
    <circle cx="70" :cy="inLeadA.y" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <circle cx="70" :cy="inLeadB.y" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <text x="60" :y="(inLeadA.y + inLeadB.y) / 2 + 5" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">1</tspan>
    </text>

    <!-- 标注 -->
    <g fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-linecap="round">
      <path :d="`M ${cx} ${cy + rOut + 4} V 246`" />
      <path :d="`M ${cx + 52} ${cy + 34} L 292 168`" />
      <path :d="`M ${cx + 4} ${brushTop.y + 16} L 224 62`" />
    </g>
    <text :x="cx" y="264" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">环形铁芯</text>
    <text x="296" y="172" font-size="14" fill="var(--c-text-dim)">绕组</text>
    <text x="228" y="66" font-size="14" fill="var(--c-physics)">电刷（滑动触头）</text>
  </svg>
</template>
