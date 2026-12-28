<!--
  P7 从多级加速到回旋加速（静态图，无 props）
  上部：多级直线加速器 —— 8 块垂直于束流的平行板 P₁…P₈（中间留孔径），
        粒子沿水平直线依次穿过，每个加速区里的一段行程越往后划得越长（速度越来越大）；
  下部：一条水平双向箭头标注「装置长度」；
  右侧：一条浅色虚线圆，暗示"改成回旋加速可以把装置做小"。全图不出现任何具体数值。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
/** 8 块平行板的横坐标（垂直于束流；每块分上下两段，中间留出束流孔径） */
const PLATE_X = [110, 168, 226, 284, 342, 400, 458, 516];

/** 板间加速区里粒子的行程短划：长度逐段递增，表示每过一个加速区速度更大 */
const GAPS = PLATE_X.slice(0, -1).map((x, index) => {
  const center = (x + PLATE_X[index + 1]) / 2;
  const length = 14 + index * 5.5;

  return { x1: center - length / 2, x2: center + length / 2 };
});
</script>

<template>
  <svg viewBox="0 0 620 260" xmlns="http://www.w3.org/2000/svg" class="lc-svg" role="img" aria-label="多级直线加速器与回旋加速的装置长度对比">
    <defs>
      <linearGradient :id="`lc-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0b1326" />
      </linearGradient>
      <radialGradient :id="`lc-${uid}-warm`" cx="91%" cy="34%" r="26%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.24" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`lc-${uid}-cool`" cx="22%" cy="33%" r="40%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.18" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`lc-${uid}-plate`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#7c8ba1" />
        <stop offset="35%" stop-color="#e8eef7" />
        <stop offset="68%" stop-color="#aebbd0" />
        <stop offset="100%" stop-color="#56657c" />
      </linearGradient>
      <linearGradient :id="`lc-${uid}-beam`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3b82f6" />
        <stop offset="60%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#dbeafe" />
      </linearGradient>
      <pattern :id="`lc-${uid}-grid`" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--c-border)" stroke-width="0.6" />
      </pattern>
      <filter :id="`lc-${uid}-blueGlow`" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="260">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#60a5fa" flood-opacity="0.75" />
      </filter>
      <filter :id="`lc-${uid}-goldGlow`" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="260">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="var(--c-accent)" flood-opacity="0.6" />
      </filter>
    </defs>
    <rect x="6" y="6" width="608" height="248" rx="22" fill="var(--c-bg-soft)" fill-opacity="0.6" />
    <rect x="9" y="9" width="602" height="242" rx="19" :fill="`url(#lc-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="9" y="9" width="602" height="242" rx="19" :fill="`url(#lc-${uid}-cool)`" />
    <rect x="9" y="9" width="602" height="242" rx="19" :fill="`url(#lc-${uid}-warm)`" />
    <rect x="13" y="13" width="594" height="234" rx="16" :fill="`url(#lc-${uid}-grid)`" opacity="0.35" />
    <!-- 束流轴线：很淡的虚线，示意粒子自左侧沿轴线射入 -->
    <line x1="88" y1="86" x2="530" y2="86" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="3 8" opacity="0.4" />
    <line x1="88" y1="86" x2="530" y2="86" stroke="#60a5fa" stroke-opacity="0.1" stroke-width="14" filter="none" opacity="0.6" />
    <!-- 8 块平行板（上下两段留出孔径）与编号 P₁…P₈ -->
    <g stroke-linecap="round">
      <template v-for="(x, index) in PLATE_X" :key="x">
        <line :x1="x" y1="46" :x2="x" y2="74" stroke="var(--c-velocity)" stroke-opacity="0.28" stroke-width="15" />
        <line :x1="x" y1="98" :x2="x" y2="126" stroke="var(--c-velocity)" stroke-opacity="0.28" stroke-width="15" />
        <line :x1="x" y1="46" :x2="x" y2="74" :stroke="`url(#lc-${uid}-plate)`" stroke-width="8" />
        <line :x1="x" y1="98" :x2="x" y2="126" :stroke="`url(#lc-${uid}-plate)`" stroke-width="8" />
        <line :x1="x" y1="49" :x2="x" y2="71" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.2" />
        <line :x1="x" y1="101" :x2="x" y2="123" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.2" />
        <text :x="x" y="146" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="var(--c-text)" stroke="none">P</text>
        <text :x="x + 1" y="151" text-anchor="start" font-family="KaTeX_Main" font-size="10" fill="var(--c-text)" stroke="none">
          {{ index + 1 }}
        </text>
      </template>
    </g>
    <!-- 射入的粒子与各加速区里的行程：越往后一段越长 ⇒ 速度越来越大 -->
    <circle cx="88" cy="86" r="10" fill="#60a5fa" opacity="0.22" />
    <circle cx="88" cy="86" r="4.6" fill="#bfdbfe" :filter="`url(#lc-${uid}-blueGlow)`" />
    <g :filter="`url(#lc-${uid}-blueGlow)`">
      <line
        v-for="(gap, index) in GAPS"
        :key="index"
        :x1="gap.x1"
        y1="86"
        :x2="gap.x2"
        y2="86"
        :stroke="`url(#lc-${uid}-beam)`"
        stroke-width="3.4"
        stroke-linecap="round"
      />
    </g>
    <g fill="#dbeafe">
      <circle v-for="(gap, index) in GAPS" :key="`bead-${index}`" :cx="gap.x2" cy="86" :r="2.6 + index * 0.22" opacity="0.9" />
    </g>
    <!-- 装置长度：水平双向箭头（双头箭头手写，尖端精确落在两端） -->
    <line x1="80" y1="186" x2="546" y2="186" stroke="var(--c-text-dim)" stroke-width="2" stroke-linecap="round" />
    <path d="M 70 186 L 81 180.5 L 81 191.5 z" fill="var(--c-text-dim)" />
    <path d="M 556 186 L 545 180.5 L 545 191.5 z" fill="var(--c-text-dim)" />
    <text x="313" y="176" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">装置长度</text>
    <!-- 虚线圆：若让粒子转圈加速，装置可以小得多 -->
    <g opacity="0.8">
      <circle cx="566" cy="88" r="30" fill="var(--c-accent)" fill-opacity="0.07" />
      <circle
        cx="566"
        cy="88"
        r="30"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2.2"
        stroke-dasharray="6 6"
        stroke-linecap="round"
        :filter="`url(#lc-${uid}-goldGlow)`"
      />
      <path d="M 582 58 L 571 52.5 L 571 63.5 z" fill="var(--c-accent)" />
    </g>
  </svg>
</template>

<style scoped>
.lc-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
