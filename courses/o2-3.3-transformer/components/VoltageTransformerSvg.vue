<!--
  第二课时：电压互感器的接法 —— 原线圈绕在方形铁芯的上横轭上，两端分别接到火线与零线（并联）；
  副线圈绕在下横轭上，接电压表。
  两只线圈都用共享组件 `Solenoid` 画成**连续螺旋线**（与本课第 6 页可拆变压器图同一画法）：
  匝距要明显小于环的投影宽度，相邻两匝才会咬在一起、看上去是一根线绕着铁芯走，
  而不是一排独立的圆环。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId();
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
    <defs>
      <linearGradient :id="`vt-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#162746" />
        <stop offset="55%" stop-color="#0c152a" />
        <stop offset="100%" stop-color="#080e1c" />
      </linearGradient>
      <radialGradient :id="`vt-${uid}-warm`" cx="42%" cy="42%" r="60%">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`vt-${uid}-core`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#94a3b8" />
        <stop offset="35%" stop-color="#e2e8f0" />
        <stop offset="65%" stop-color="#64748b" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <linearGradient :id="`vt-${uid}-wire`" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="0" y2="200">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="55%" stop-color="#93c5fd" />
        <stop offset="100%" stop-color="#60a5fa" />
      </linearGradient>
      <filter :id="`vt-${uid}-blue`" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="200">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#60a5fa" flood-opacity="0.8" />
      </filter>
      <filter :id="`vt-${uid}-teal`" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="200">
        <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="var(--c-physics)" flood-opacity="0.75" />
      </filter>
      <filter :id="`vt-${uid}-shadow`" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="200">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#020617" flood-opacity="0.75" />
      </filter>
    </defs>
    <rect x="3" y="3" width="234" height="194" rx="16" :fill="`url(#vt-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1" />
    <rect x="3" y="3" width="234" height="194" rx="16" :fill="`url(#vt-${uid}-warm)`" />
    <!-- 火线、零线：都从画面左边整根贯穿到右边（原线路照常供电，互感器只是并上去取样） -->
    <path
      :d="`M 12 ${liveY} H ${lineRightX}`"
      fill="none"
      :stroke="`url(#vt-${uid}-wire)`"
      stroke-width="2.1"
      stroke-linecap="round"
      :filter="`url(#vt-${uid}-shadow)`"
    />
    <path
      :d="`M 12 ${neutralY} H ${lineRightX}`"
      fill="none"
      :stroke="`url(#vt-${uid}-wire)`"
      stroke-width="2.1"
      stroke-linecap="round"
      :filter="`url(#vt-${uid}-shadow)`"
    />
    <text x="12" y="15" font-size="12" fill="var(--c-text-dim)">火线</text>
    <text x="12" y="37" font-size="12" fill="var(--c-text-dim)">零线</text>

    <!-- 铁芯 -->
    <path
      :d="corePath"
      fill-rule="evenodd"
      :fill="`url(#vt-${uid}-core)`"
      stroke="#cbd5e1"
      stroke-width="1.4"
      stroke-linejoin="round"
      :filter="`url(#vt-${uid}-shadow)`"
    />

    <!-- 原线圈：绕上横轭的连续螺旋线，左端引线接到零线、右端引线接到火线（右端那根跨过零线，交叉处不画连接点） -->
    <g :filter="`url(#vt-${uid}-blue)`">
      <Solenoid
        :x="coilX"
        :y="barTop"
        :length="primaryLen"
        :radius="coilR"
        :turns="primaryTurns"
        direction="ccw"
        orientation="horizontal"
        :phase="0"
        :line-width="2.6"
        :back-opacity="0.3"
        color="var(--c-accent-2)"
      />
    </g>
    <path
      :d="`M ${primaryLeftX} ${primaryTapY} V ${neutralY} M ${primaryRightX} ${primaryTapY} V ${liveY}`"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-width="2.2"
      stroke-linecap="round"
      :filter="`url(#vt-${uid}-blue)`"
    />
    <circle :cx="primaryLeftX" :cy="neutralY" r="4.4" fill="var(--c-accent-2)" opacity="0.28" />
    <circle :cx="primaryLeftX" :cy="neutralY" r="3.1" fill="#dbeafe" />
    <circle :cx="primaryRightX" :cy="liveY" r="4.4" fill="var(--c-accent-2)" opacity="0.28" />
    <circle :cx="primaryRightX" :cy="liveY" r="3.1" fill="#dbeafe" />

    <!-- 副线圈：绕下横轭的连续螺旋线（匝少 → 降压），两端从环底出线接电压表 -->
    <g :filter="`url(#vt-${uid}-teal)`">
      <Solenoid
        :x="coilX"
        :y="barBottom"
        :length="secondaryLen"
        :radius="coilR"
        :turns="secondaryTurns"
        direction="ccw"
        orientation="horizontal"
        :phase="180"
        :line-width="2.4"
        :back-opacity="0.3"
        color="var(--c-physics)"
      />
    </g>
    <path
      :d="`M ${secondaryLeftX} ${secondaryTapY} V ${meterY} H ${meterX - meterR} M ${meterX + meterR} ${meterY} H ${secondaryRightX} V ${secondaryTapY}`"
      fill="none"
      stroke="var(--c-physics)"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      :filter="`url(#vt-${uid}-teal)`"
    />
    <g :filter="`url(#vt-${uid}-teal)`">
      <CircuitMeter :x="meterX" :y="meterY" kind="v" :r="meterR" color="var(--c-physics)" />
    </g>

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
