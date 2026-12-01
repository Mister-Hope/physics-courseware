<!--
  第二课时：电压互感器的接法 —— 原线圈绕在方形铁芯的上横轭上，两端分别接到火线与零线（并联）；
  副线圈绕在下横轭上，接电压表。
  两只线圈都用共享组件 `Solenoid` 画成**连续螺旋线**（与本课第 6 页可拆变压器图同一画法）：
  匝距要明显小于环的投影宽度，相邻两匝才会咬在一起、看上去是一根线绕着铁芯走，
  而不是一排独立的圆环。
-->
<script setup lang="ts">
/** 方形铁芯：外框 x 60~~180、y 66~~154，环宽 16；上横轭中线 y = 74，下横轭中线 y = 146 */
const corePath = "M 60 66 H 180 V 154 H 60 Z M 76 82 H 164 V 138 H 76 Z";
const barTop = 74;
const barBottom = 146;
/** 线圈中线 x = 120、环半径 15（环要高过 16 厚的横轭，才看得出是"绕"在上面） */
const coilX = 120;
const coilR = 15;
/** 原线圈密（匝多）、副线圈疏且短（匝少）—— 两者一对比就能看出 n1 > n2 */
const primaryLen = 56;
const primaryTurns = 7;
const secondaryLen = 40;
const secondaryTurns = 4;
/** 螺旋线两个出头：原线圈在环顶，副线圈在环底（phase 180） */
const primaryTapY = barTop - coilR;
const secondaryTapY = barBottom + coilR;
const primaryLeftX = coilX - primaryLen / 2;
const primaryRightX = coilX + primaryLen / 2;
const secondaryLeftX = coilX - secondaryLen / 2;
const secondaryRightX = coilX + secondaryLen / 2;
/** 火线 / 零线高度：两条线都从左贯穿到右，原线圈只是并联挂在它们之间 */
const liveY = 22;
const neutralY = 44;
/** 两条线右端（贯穿到画面右侧，表示线路照常接到负载、互感器不改变原线路） */
const lineRightX = 228;
/** 电压表圆心与半径 */
const meterX = 120;
const meterY = 182;
const meterR = 14;
</script>

<template>
  <svg viewBox="0 0 240 200" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 火线、零线：都从画面左边整根贯穿到右边（原线路照常供电，互感器只是并上去取样） -->
    <path :d="`M 12 ${liveY} H ${lineRightX}`" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <path :d="`M 12 ${neutralY} H ${lineRightX}`" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <text x="12" y="15" font-size="12" fill="var(--c-text-dim)">火线</text>
    <text x="12" y="37" font-size="12" fill="var(--c-text-dim)">零线</text>

    <!-- 铁芯 -->
    <path :d="corePath" fill-rule="evenodd" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linejoin="round" />

    <!-- 原线圈：绕上横轭的连续螺旋线，左端引线接到零线、右端引线接到火线（右端那根跨过零线，交叉处不画连接点） -->
    <Solenoid
      :x="coilX"
      :y="barTop"
      :length="primaryLen"
      :radius="coilR"
      :turns="primaryTurns"
      direction="ccw"
      orientation="horizontal"
      :phase="0"
      :line-width="2.2"
      :back-opacity="0.3"
      color="var(--c-accent-2)"
    />
    <path
      :d="`M ${primaryLeftX} ${primaryTapY} V ${neutralY} M ${primaryRightX} ${primaryTapY} V ${liveY}`"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-width="2"
      stroke-linecap="round"
    />
    <circle :cx="primaryLeftX" :cy="neutralY" r="3.4" fill="var(--c-accent-2)" />
    <circle :cx="primaryRightX" :cy="liveY" r="3.4" fill="var(--c-accent-2)" />

    <!-- 副线圈：绕下横轭的连续螺旋线（匝少 → 降压），两端从环底出线接电压表 -->
    <Solenoid
      :x="coilX"
      :y="barBottom"
      :length="secondaryLen"
      :radius="coilR"
      :turns="secondaryTurns"
      direction="ccw"
      orientation="horizontal"
      :phase="180"
      :line-width="2.2"
      :back-opacity="0.3"
      color="var(--c-physics)"
    />
    <path
      :d="`M ${secondaryLeftX} ${secondaryTapY} V ${meterY} H ${meterX - meterR} M ${meterX + meterR} ${meterY} H ${secondaryRightX} V ${secondaryTapY}`"
      fill="none"
      stroke="var(--c-physics)"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <CircuitMeter :x="meterX" :y="meterY" kind="v" :r="meterR" color="var(--c-physics)" />

    <!-- 匝数标注 -->
    <text x="186" y="79" font-size="14" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="186" y="151" font-size="14" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>
