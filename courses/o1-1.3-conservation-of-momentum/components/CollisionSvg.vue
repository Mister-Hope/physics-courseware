<!-- 第 2、4 页：A、B 两车碰撞。碰撞前/中/后由 state 切换，可叠加系统边界和内力。 -->
<template>
  <svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A、B 两车碰撞前、碰撞中和碰撞后的示意">
    <text v-if="!showSystem" x="24" y="34" fill="var(--c-text-dim)" font-family="sans-serif" font-size="27">
      {{ stageLabel }}
    </text>
    <SurfaceHatch :from="{ x: 40, y: 288 }" :to="{ x: 760, y: 288 }" side="below" />

    <g v-if="state === 'before'">
      <CourseArrow :from="{ x: 234, y: 124 }" :to="{ x: 386, y: 124 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="309" y="102" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">
        v<tspan dy="6" font-size="24">2</tspan>
      </text>
      <CourseArrow :from="{ x: 442, y: 78 }" :to="{ x: 540, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="490" y="58" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">
        v<tspan dy="6" font-size="24">1</tspan>
      </text>
    </g>

    <g v-if="state === 'after'">
      <CourseArrow :from="{ x: 252, y: 124 }" :to="{ x: 348, y: 124 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="302" y="102" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">
        v<tspan dy="6" font-size="24">2</tspan><tspan dy="-6" font-size="30">'</tspan>
      </text>
      <CourseArrow :from="{ x: 412, y: 78 }" :to="{ x: 558, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="485" y="58" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">
        v<tspan dy="6" font-size="24">1</tspan><tspan dy="-6" font-size="30">'</tspan>
      </text>
    </g>

    <g>
      <circle cx="283" cy="274" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent-2)" stroke-width="2" />
      <circle cx="350" cy="274" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent-2)" stroke-width="2" />
      <circle cx="439" cy="274" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent)" stroke-width="2" />
      <circle cx="506" cy="274" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent)" stroke-width="2" />
      <rect x="238" y="168" width="146" height="96" rx="14" fill="var(--c-accent-2-soft)" stroke="var(--c-accent-2)" stroke-width="2.6" />
      <rect x="394" y="168" width="146" height="96" rx="14" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.6" />
      <text x="311" y="230" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="36" text-anchor="middle">B</text>
      <text x="467" y="230" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="36" text-anchor="middle">A</text>
    </g>

    <g v-if="state === 'during'">
      <CourseArrow :from="{ x: 467, y: 216 }" :to="{ x: 642, y: 216 }" stroke="var(--c-force)" :stroke-width="3.6" />
      <text x="650" y="232" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="34">F<tspan dy="6" font-size="24">1</tspan></text>
      <CourseArrow :from="{ x: 311, y: 216 }" :to="{ x: 138, y: 216 }" stroke="var(--c-force)" :stroke-width="3.6" />
      <text x="130" y="232" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="end">
        F<tspan dy="6" font-size="24">2</tspan>
      </text>
    </g>

    <g v-if="showSystem">
      <rect x="82" y="40" width="566" height="242" rx="20" fill="none" stroke="var(--c-accent-2)" stroke-width="2.4" stroke-dasharray="10 8" opacity="0.85" />
      <text x="104" y="70" fill="var(--c-accent-2)" font-family="sans-serif" font-size="27">系统</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { state = "before", showSystem = false } = defineProps<{
  state?: "before" | "during" | "after";
  showSystem?: boolean;
}>();

const stageLabel = computed(() => {
  if (state === "during") return "碰撞中";
  if (state === "after") return "碰撞后";
  return "碰撞前";
});
</script>
