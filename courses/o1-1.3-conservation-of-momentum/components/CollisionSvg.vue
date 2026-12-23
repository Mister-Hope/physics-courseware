<!-- 第 2、4 页：A、B 两车碰撞。碰撞前/中/后由 state 切换，可叠加系统边界和内力。 -->
<template>
  <svg viewBox="0 0 800 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A、B 两车碰撞前、碰撞中和碰撞后的示意">
    <defs>
      <linearGradient id="col-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.35" stop-color="#f3b64f" />
        <stop offset="1" stop-color="#b6691f" />
      </linearGradient>
      <linearGradient id="col-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bfdbfe" />
        <stop offset="0.35" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <radialGradient id="col-wheel" cx="38%" cy="32%" r="72%">
        <stop offset="0" stop-color="#cbd5e1" />
        <stop offset="0.45" stop-color="#475569" />
        <stop offset="1" stop-color="#171d2b" />
      </radialGradient>
    </defs>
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
      <circle cx="283" cy="274" r="15" fill="url(#col-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
      <circle cx="350" cy="274" r="15" fill="url(#col-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
      <circle cx="439" cy="274" r="15" fill="url(#col-wheel)" stroke="var(--c-accent)" stroke-width="2" />
      <circle cx="506" cy="274" r="15" fill="url(#col-wheel)" stroke="var(--c-accent)" stroke-width="2" />
      <rect x="238" y="168" width="146" height="96" rx="16" fill="url(#col-blue)" stroke="var(--c-accent-2)" stroke-width="2.2" />
      <rect x="394" y="168" width="146" height="96" rx="16" fill="url(#col-gold)" stroke="var(--c-accent)" stroke-width="2.2" />
      <rect x="250" y="174" width="122" height="9" rx="4.5" fill="#fff" opacity="0.3" />
      <rect x="406" y="174" width="122" height="9" rx="4.5" fill="#fff" opacity="0.32" />
      <text x="311" y="230" fill="#10204a" font-family="KaTeX_Math" font-style="italic" font-size="36" text-anchor="middle">B</text>
      <text x="467" y="230" fill="#3b2208" font-family="KaTeX_Math" font-style="italic" font-size="36" text-anchor="middle">A</text>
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
