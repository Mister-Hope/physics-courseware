<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ showEnd?: boolean }>(), { showEnd: false });

const PIVOT = { x: 210, y: 150 };
const ARM = 112;
const BALL_RADIUS = 18;

const aPosition = computed(() => (props.showEnd ? { x: PIVOT.x, y: PIVOT.y - ARM } : { x: PIVOT.x - ARM, y: PIVOT.y }));
const bPosition = computed(() => (props.showEnd ? { x: PIVOT.x, y: PIVOT.y + ARM } : { x: PIVOT.x + ARM, y: PIVOT.y }));
</script>

<template>
  <svg class="rod-system" viewBox="0 0 420 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轻杆两端固定 A、B 两球，可绕中点 O 在竖直平面内转动">
    <g v-if="showEnd" opacity="0.32">
      <line x1="98" y1="150" x2="322" y2="150" stroke="var(--c-neutral-300)" stroke-width="2.4" stroke-dasharray="8 8" />
      <circle cx="98" cy="150" r="18" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-dasharray="5 5" />
      <circle cx="322" cy="150" r="18" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-dasharray="5 5" />
    </g>
    <line :x1="aPosition.x" :y1="aPosition.y" :x2="bPosition.x" :y2="bPosition.y" stroke="var(--c-neutral-200)" stroke-width="7" stroke-linecap="round" />
    <circle :cx="aPosition.x" :cy="aPosition.y" :r="BALL_RADIUS" fill="var(--c-accent)" fill-opacity="0.22" stroke="var(--c-accent)" stroke-width="3" />
    <circle :cx="bPosition.x" :cy="bPosition.y" :r="BALL_RADIUS" fill="var(--c-accent-2)" fill-opacity="0.22" stroke="var(--c-accent-2)" stroke-width="3" />
    <text :x="aPosition.x" :y="aPosition.y + 7" text-anchor="middle" font-size="21" font-family="KaTeX_Main" fill="var(--c-accent)">A</text>
    <text :x="bPosition.x" :y="bPosition.y + 7" text-anchor="middle" font-size="21" font-family="KaTeX_Main" fill="var(--c-accent-2)">B</text>
    <circle cx="210" cy="150" r="8" fill="var(--c-neutral-900)" stroke="var(--c-neutral-200)" stroke-width="3" />
    <text x="228" y="137" font-size="21" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">O</text>
    <g v-if="showEnd">
      <CourseArrow :from="{ x: 240, y: 26 }" :to="{ x: 292, y: 26 }" stroke="var(--c-accent-2)" :stroke-width="3" />
      <text x="286" y="14" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent-2)">v<tspan dy="4" font-size="12">A</tspan></text>
      <CourseArrow :from="{ x: 180, y: 285 }" :to="{ x: 128, y: 285 }" stroke="var(--c-accent-2)" :stroke-width="3" />
      <text x="116" y="297" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent-2)">v<tspan dy="4" font-size="12">B</tspan></text>
    </g>
  </svg>
</template>

<style scoped>
.rod-system {
  display: block;
  width: 100%;
  max-width: 380px;
  height: auto;
  margin: 0 auto;
}
</style>
