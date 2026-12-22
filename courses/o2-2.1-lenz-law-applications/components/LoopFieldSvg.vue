<!--
  第 3 页：匀强磁场垂直纸面向里且正在增强，圆形闭合线圈中的感应电流。
  step 0 给干净题目图；step 1 显示磁通量变化；step 2 显示感应磁场与电流箭头；step 3 点出电流方向。
-->
<script setup lang="ts">
const { step = 0 } = defineProps<{
  /** 0=题干图；1=Φ 增大；2=B感 与电流箭头；3=电流方向文字 */
  step?: number;
}>();
</script>

<template>
  <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="磁场向里增强时圆形线圈的感应电流">
    <FieldDots :x="140" :y="58" :cols="10" :rows="9" :spacing="27" :size="4.8" :line-width="1.8" :opacity="0.42" />
    <circle cx="280" cy="164" r="98" fill="none" stroke="var(--c-text)" stroke-width="4.4" />
    <g v-if="step >= 1">
      <text x="22" y="72" font-family="KaTeX_Math" font-style="italic" font-size="26" fill="var(--c-text)">Φ</text>
      <text x="58" y="72" font-size="22" fill="var(--c-accent)">向里、增大</text>
    </g>
    <g v-if="step >= 2">
      <FieldMark :x="484" :y="148" :r="20" dir="out" color="var(--c-accent)" />
      <text x="484" y="192" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent)">B<tspan dy="5" font-size="15">感</tspan><tspan dy="-5" font-size="20"> 向外</tspan></text>
      <CourseArrow :from="{ x: 326, y: 81 }" :to="{ x: 235, y: 82 }" stroke="var(--c-velocity)" :stroke-width="4.4" />
      <CourseArrow :from="{ x: 236, y: 247 }" :to="{ x: 326, y: 246 }" stroke="var(--c-velocity)" :stroke-width="4.4" />
    </g>
    <text v-if="step >= 3" x="280" y="321" text-anchor="middle" font-size="24" fill="var(--c-velocity)">感应电流：逆时针</text>
  </svg>
</template>
