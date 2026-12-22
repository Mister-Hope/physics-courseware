<!--
  第 7 页：长直导线中的电流增大，下方闭合金属环的感应电流与受力趋势。
  step 0 给干净题目图；step 1 显示导线在环处产生的 B0；step 2 显示 B感 与感应电流；
  step 3 显示安培力向下、环有远离导线的趋势。
-->
<script setup lang="ts">
const { step = 0 } = defineProps<{
  /** 0=题干图；1=B0 向里增大；2=感应电流；3=安培力方向 */
  step?: number;
}>();
</script>

<template>
  <svg viewBox="0 0 560 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="长直导线电流增大时下方金属环的感应电流与受力">
    <line x1="30" y1="60" x2="530" y2="60" stroke="var(--c-neutral-300)" stroke-width="4.5" />
    <CourseArrow :from="{ x: 80, y: 60 }" :to="{ x: 230, y: 60 }" stroke="var(--c-accent)" :stroke-width="4" label="I" :label-dx="-18" :label-dy="-16" />
    <circle cx="260" cy="196" r="94" fill="none" stroke="var(--c-text)" stroke-width="4.2" />
    <g v-if="step >= 1">
      <FieldDots :x="202" :y="128" :cols="5" :rows="5" :spacing="29" :size="4.6" :line-width="1.8" :opacity="0.42" />
      <text x="386" y="136" font-size="22" fill="var(--c-accent)"><tspan font-family="KaTeX_Math" font-style="italic">B</tspan> 向里、增大</text>
    </g>
    <g v-if="step >= 2">
      <FieldMark :x="468" :y="102" :r="20" dir="out" color="var(--c-accent)" />
      <text x="468" y="146" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-accent)">B<tspan dy="5" font-size="15">感</tspan><tspan dy="-5" font-size="19"> 向外</tspan></text>
      <CourseArrow :from="{ x: 310, y: 116 }" :to="{ x: 216, y: 116 }" stroke="var(--c-velocity)" :stroke-width="4.2" />
      <CourseArrow :from="{ x: 210, y: 278 }" :to="{ x: 304, y: 278 }" stroke="var(--c-velocity)" :stroke-width="4.2" />
    </g>
    <g v-if="step >= 3">
      <CourseArrow :from="{ x: 260, y: 196 }" :to="{ x: 260, y: 318 }" stroke="var(--c-force)" :stroke-width="3.6" :head-size="12" />
      <text x="274" y="246" font-size="21" fill="var(--c-force)"><tspan font-family="KaTeX_Math" font-style="italic">F</tspan><tspan dy="4" font-size="15">安</tspan><tspan dy="-4"> 向下</tspan></text>
      <text x="274" y="277" font-size="20" fill="var(--c-text)">远离导线</text>
    </g>
  </svg>
</template>
