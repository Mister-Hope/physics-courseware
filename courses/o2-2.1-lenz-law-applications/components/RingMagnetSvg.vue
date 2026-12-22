<!--
  第 4 页：悬挂的铝环与靠近 / 移开的条形磁体。
  mode="approach" 磁体从右侧靠近，show-force 后显示环受向外的斥力；
  mode="away" 磁体向右移开，show-force 后显示环受向磁体的引力。
  条形磁体用共享 BarMagnet；运动箭头常显，力的分析箭头点击后才显示。
-->
<script setup lang="ts">
import { computed } from "vue";

const {
  mode = "approach",
  showForce = false,
} = defineProps<{
  /** 磁体靠近（approach）还是移开（away） */
  mode?: "approach" | "away";
  /** 是否显示铝环所受的磁场力 */
  showForce?: boolean;
}>();

/** 磁体中心 x：靠近时较近，移开时退到右侧 */
const magnetX = computed<number>(() => (mode === "approach" ? 205 : 255));
</script>

<template>
  <svg viewBox="0 0 330 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="磁体靠近或远离铝环">
    <line x1="95" y1="4" x2="95" y2="54" stroke="var(--c-neutral-500)" stroke-width="1.8" />
    <ellipse cx="95" cy="110" rx="29" ry="56" fill="none" stroke="var(--c-neutral-300)" stroke-width="4.2" />
    <BarMagnet :x="magnetX" :y="110" :length="80" :width="27" n-side="left" />
    <CourseArrow
      :from="{ x: mode === 'approach' ? 300 : 226, y: 66 }"
      :to="{ x: mode === 'approach' ? 214 : 322, y: 66 }"
      stroke="var(--c-text-dim)"
      :stroke-width="2.8"
      :head-size="11"
    />
    <g v-if="showForce">
      <CourseArrow
        :from="{ x: 95, y: 110 }"
        :to="{ x: mode === 'approach' ? 14 : 174, y: 110 }"
        stroke="var(--c-force)"
        :stroke-width="3.4"
        :head-size="12"
      />
      <text
        :x="mode === 'approach' ? 53 : 132"
        y="96"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="23"
        fill="var(--c-force)"
      >F</text>
    </g>
  </svg>
</template>
