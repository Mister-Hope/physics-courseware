<!--
  第二课时：电流互感器的接法 —— 原线圈就是那根火线，它绕着铁芯的上横轭绕 3 匝（串联），
  所以 n1 = 3；副线圈绕在下横轭上（6 匝）接电流表，n2 > n1 → 升压。
  零线在铁芯上方直接通过，不接任何东西。
  原、副线圈都用共享组件 `Solenoid` 画成连续螺旋线（与第 6 页可拆变压器同一画法）：
  匝距要明显小于绕线一匝的投影宽度，相邻两匝才会咬在一起，看上去是一根线绕着铁轭走。
-->
<script setup lang="ts">
/** 方形铁芯：与电压互感器同一套几何，外框 x 60~~180、y 66~~154，环宽 16；上横轭中线 y = 74 */
const corePath = "M 60 66 H 180 V 154 H 60 Z M 76 82 H 164 V 138 H 76 Z";
const barTop = 74;
const barBottom = 146;
/** 两线圈共用的环半径：要明显高过 16 厚的横轭，才看得出是"绕"在上面 */
const coilX = 120;
const coilR = 15;
/** 原线圈：火线绕上横轭 3 匝（n1 = 3），匝距 28/3 ≈ 9.3 < 0.68r，咬合成螺旋 */
const primaryLen = 28;
const primaryTurns = 3;
const primaryLeftX = coilX - primaryLen / 2;
const primaryRightX = coilX + primaryLen / 2;
const primaryTapY = barTop - coilR;
/** 副线圈：绕下横轭 6 匝（比 n1 = 3 多 → 升压） */
const secondaryLen = 56;
const secondaryTurns = 6;
const secondaryLeftX = coilX - secondaryLen / 2;
const secondaryRightX = coilX + secondaryLen / 2;
const secondaryTapY = barBottom + coilR;
/** 两条线：零线在最上面直通；火线在它下面，中间绕铁芯 3 圈再出去 */
const neutralY = 22;
const liveY = 48;
const meterX = 120;
const meterY = 182;
const meterR = 14;
</script>

<template>
  <svg viewBox="0 0 240 200" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 零线：整根从左到右直通，不接任何东西（本图要突出的重点） -->
    <path :d="`M 12 ${neutralY} H 228`" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <text x="12" y="15" font-size="12" fill="var(--c-text-dim)">零线</text>

    <!-- 铁芯 -->
    <path :d="corePath" fill-rule="evenodd" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linejoin="round" />

    <!-- 火线：从左边来，绕上横轭 3 圈，再从右边出去（两个出头都在环顶） -->
    <path
      :d="`M 12 ${liveY} H ${primaryLeftX} V ${primaryTapY} M ${primaryRightX} ${primaryTapY} V ${liveY} H 228`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <text x="12" y="41" font-size="12" fill="var(--c-text-dim)">火线</text>
    <Solenoid
      :x="coilX"
      :y="barTop"
      :length="primaryLen"
      :radius="coilR"
      :turns="primaryTurns"
      direction="ccw"
      orientation="horizontal"
      :phase="0"
      :line-width="2.4"
      :back-opacity="0.3"
      color="var(--c-text)"
    />

    <!-- 副线圈：绕下横轭的连续螺旋线，两端从环底出线接电流表 -->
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
    <CircuitMeter :x="meterX" :y="meterY" kind="a" :r="meterR" color="var(--c-physics)" />

    <!-- 匝数标注 -->
    <text x="186" y="79" font-size="14" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="186" y="151" font-size="14" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>
