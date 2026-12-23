<!--
  o2 2.2 法拉第定律：绕端点/绕任意转轴匀速转动的导体棒（俯视水平放置，瞬时棒沿水平）。
  B 垂直纸面向里；逆时针转动时棒上各点线速度沿棒线性分布，v = ωr。
-->
<script setup lang="ts">
const { pivot = "end", step = 0 } = defineProps<{
  pivot?: "end" | "general";
  step?: number;
}>();
const tip = 430;
const rodY = 180;
const oX = pivot === "end" ? 110 : 250;
// 从 O 到右端为 l1，从 O 到左端为 l2；逆时针时右侧向上、左侧向下
const rightArrows =
  pivot === "end"
    ? [
        { x: 190, len: 26 },
        { x: 270, len: 52 },
        { x: 350, len: 78 },
        { x: 430, len: 100 },
      ]
    : [
        { x: 290, len: 24 },
        { x: 330, len: 46 },
        { x: 370, len: 68 },
        { x: 410, len: 92 },
        { x: 430, len: 100 },
      ];
const leftArrows =
  pivot === "general"
    ? [
        { x: 210, len: 22 },
        { x: 170, len: 44 },
        { x: 130, len: 66 },
        { x: 110, len: 78 },
      ]
    : [];
const rodStart = pivot === "general" ? 110 : oX;
</script>

<template>
  <svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" class="w-full">
    <FieldDots :x="64" :y="68" :cols="10" :rows="6" :spacing="42" :size="3.5" :opacity="0.55" dir="in" />
    <!-- 转动轴 -->
    <circle :cx="oX" :cy="rodY" r="6" fill="var(--c-surface)" stroke="var(--c-accent)" stroke-width="2.5" />
    <text :x="oX - 8" :y="rodY + 30" text-anchor="end" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-accent)">O</text>
    <!-- 导体棒（瞬时水平） -->
    <line :x1="rodStart" :y1="rodY" :x2="tip" :y2="rodY" stroke="var(--c-accent)" stroke-width="7" stroke-linecap="round" />
    <!-- 各点线速度：r 越大，箭头越长 -->
    <template v-if="step >= 1">
      <g v-for="a in rightArrows" :key="`r-${a.x}`">
        <CourseArrow :from="{ x: a.x, y: rodY - 10 }" :to="{ x: a.x, y: rodY - 10 - a.len }" stroke="var(--c-velocity)" :stroke-width="2.4" />
      </g>
      <g v-for="a in leftArrows" :key="`l-${a.x}`">
        <CourseArrow :from="{ x: a.x, y: rodY + 10 }" :to="{ x: a.x, y: rodY + 10 + a.len }" stroke="var(--c-velocity)" :stroke-width="2.4" />
      </g>
    </template>
    <text v-if="pivot === 'end'" :x="tip + 10" :y="rodY - 92" font-family="KaTeX_Math, serif" font-style="italic" font-size="21" fill="var(--c-velocity)">
      v
    </text>
    <template v-if="pivot === 'end'">
      <!-- 棒长 l -->
      <g stroke="var(--c-text-dim)" stroke-width="1.3">
        <line :x1="110" :y1="236" :x2="430" :y2="236" />
        <line :x1="110" :y1="230" :x2="110" :y2="242" />
        <line :x1="430" :y1="230" :x2="430" :y2="242" />
      </g>
      <text :x="270" :y="266" text-anchor="middle" font-family="KaTeX_Math, serif" font-style="italic" font-size="22" fill="var(--c-text-dim)">l</text>
      <g v-if="step >= 2" font-size="16" fill="var(--c-accent)" text-anchor="middle">
        <text :x="150" :y="212">ω</text>
      </g>
    </template>
    <template v-else>
      <g stroke="var(--c-text-dim)" stroke-width="1.3">
        <line :x1="110" :y1="236" :x2="250" :y2="236" />
        <line :x1="110" :y1="230" :x2="110" :y2="242" />
        <line :x1="250" :y1="226" :x2="250" :y2="242" />
        <line :x1="250" :y1="246" :x2="430" :y2="246" />
        <line :x1="430" :y1="240" :x2="430" :y2="252" />
      </g>
      <text :x="180" :y="267" text-anchor="middle" font-family="KaTeX_Math, serif" font-style="italic" font-size="20" fill="var(--c-text-dim)">l₂</text>
      <text :x="340" :y="276" text-anchor="middle" font-family="KaTeX_Math, serif" font-style="italic" font-size="20" fill="var(--c-text-dim)">l₁</text>
      <text :x="452" :y="162" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-velocity)">v₁</text>
      <text :x="90" :y="162" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-velocity)">v₂</text>
    </template>
  </svg>
</template>
