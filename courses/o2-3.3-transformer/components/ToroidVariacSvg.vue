<!--
  第二课时：环形自耦调压器（自耦变压器最常见的一种实物形态）示意图 —— 俯视。
  环形铁芯上绕一整个绕组（绕组两端接电源），电刷臂随转轴一起转、指尖压在绕组上，
  从绕组中引出一个可变抽头，所以 n2 连续可变；U2 从「电刷 ↔ 绕组一端」取出。
  电刷画成从中心旋钮伸出、指针指尖落在线圈最外侧的触头。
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

/** 中心旋钮（转轴） */
const hubR = 15;
/** 电刷臂：从旋钮竖直向上，触头指针压在最外侧的绕组上（r=66，正好落在绕组带 40~66 的外沿） */
const armTipY = cy - (rOut - 6);
const armTopY = cy - rOut - 34;
/** 绕组引出导线：两条输入引线 */
const tapOnRim = (deg: number): { x: number; y: number } => ({
  x: cx + rOut * Math.cos((deg * Math.PI) / 180),
  y: cy + rOut * Math.sin((deg * Math.PI) / 180),
});
const inLeadUpper = tapOnRim(195);
const inLeadLower = tapOnRim(155);
/** U2 接线端 */
const termA = { x: 300, y: 34 };
</script>

<template>
  <svg viewBox="14 16 330 272" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 环形铁芯 -->
    <circle :cx="cx" :cy="cy" :r="rOut" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <circle :cx="cx" :cy="cy" :r="rIn" fill="var(--c-bg)" stroke="var(--c-text-dim)" stroke-width="1.8" />

    <!-- 绕组 -->
    <g stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round">
      <line v-for="(t, i) in windingTicks" :key="i" :x1="t.x1" :y1="t.y1" :x2="t.x2" :y2="t.y2" />
    </g>

    <!-- 中心旋钮 -->
    <circle :cx="cx" :cy="cy" :r="hubR" fill="var(--c-surface-solid)" stroke="var(--c-accent)" stroke-width="2" />

    <!-- 电刷臂：旋钮 → 压在最外侧绕组上的指针触头 → 引出到 U2 接线端 -->
    <line :x1="cx" :y1="cy - hubR" :x2="cx" :y2="armTopY" stroke="var(--c-physics)" stroke-width="5" stroke-linecap="round" />
    <path :d="`M ${cx - 7} ${armTipY - 14} L ${cx + 7} ${armTipY - 14} L ${cx} ${armTipY} Z`" fill="var(--c-physics)" />
    <path :d="`M ${cx} ${armTopY} H ${termA.x}`" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <circle :cx="termA.x" :cy="termA.y" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />

    <!-- 输入引线：绕组两端 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round">
      <path :d="`M ${inLeadUpper.x} ${inLeadUpper.y} H 70`" />
      <path :d="`M ${inLeadLower.x} ${inLeadLower.y} H 70`" />
    </g>
    <circle cx="70" :cy="inLeadUpper.y" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <circle cx="70" :cy="inLeadLower.y" r="3.2" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <text x="60" :y="(inLeadUpper.y + inLeadLower.y) / 2 + 5" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">1</tspan>
    </text>

    <!-- U2：与 U1 共用绕组一端，另一端就是电刷 -->
    <text :x="termA.x + 8" y="30" font-size="15" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">2</tspan>
    </text>

    <!-- 标注 -->
    <g fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-linecap="round">
      <path :d="`M 168 108 L 134 96`" />
      <path :d="`M ${cx} ${cy + rOut + 2} V 228`" />
    </g>
    <text x="128" y="92" text-anchor="end" font-size="14" fill="var(--c-text-dim)">绕组</text>
    <text :x="cx" y="242" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">环形铁芯</text>
    <text x="196" y="54" text-anchor="end" font-size="14" fill="var(--c-physics)">电刷（滑动触头）</text>
  </svg>
</template>
