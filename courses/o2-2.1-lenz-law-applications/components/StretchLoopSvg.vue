<!--
  第 5 页：匀强磁场垂直纸面向里且正在增强时，弹性金属环的面积变化趋势。
  show-trend 后按状态显示“收缩”或“扩张”的四个趋势箭头与文字。
-->
<script setup lang="ts">
import { computed } from "vue";

const {
  showTrend = false,
  trend = "shrink",
} = defineProps<{
  /** 是否显示面积变化趋势 */
  showTrend?: boolean;
  /** 磁通量增大→收缩；磁通量减小→扩张 */
  trend?: "shrink" | "expand";
}>();

const arrows = computed(() => {
  const inward = trend === "shrink";
  return [
    { from: { x: 260, y: 60 }, to: { x: 260, y: inward ? 108 : 16 } },
    { from: { x: 260, y: 244 }, to: { x: 260, y: inward ? 196 : 288 } },
    { from: { x: 166, y: 152 }, to: { x: inward ? 214 : 114, y: 152 } },
    { from: { x: 354, y: 152 }, to: { x: inward ? 306 : 406, y: 152 } },
  ];
});
</script>

<template>
  <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="磁场增强时弹性金属环的面积变化趋势">
    <FieldDots :x="145" :y="48" :cols="9" :rows="8" :spacing="28" :size="4.8" :line-width="1.8" :opacity="0.42" />
    <circle cx="260" cy="152" r="94" fill="none" stroke="var(--c-text)" stroke-width="4.2" />
    <g v-if="showTrend">
      <CourseArrow
        v-for="(arrow, index) in arrows"
        :key="index"
        :from="arrow.from"
        :to="arrow.to"
        stroke="var(--c-velocity)"
        :stroke-width="3.8"
        :head-size="11"
      />
      <text x="260" y="291" text-anchor="middle" font-size="24" fill="var(--c-velocity)">{{ trend === "shrink" ? "面积缩小" : "面积扩大" }}</text>
    </g>
  </svg>
</template>
