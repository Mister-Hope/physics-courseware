<script setup lang="ts">
const { showForces = false, showLength = false } = defineProps<{
  showForces?: boolean;
  showLength?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第二课时：水平传送带，物块轻放在 A 端，带以 v0 向右匀速 -->
  <svg viewBox="0 0 420 232" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="112" width="340" height="26" rx="13" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
    <circle cx="43" cy="125" r="12" fill="none" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="357" cy="125" r="12" fill="none" stroke="var(--c-accent)" stroke-width="2" />
    <rect
      x="112"
      y="70"
      width="60"
      height="42"
      rx="4"
      fill="color-mix(in srgb, var(--c-surface-solid) 88%, transparent)"
      stroke="var(--c-accent-2)"
      stroke-width="2.2"
    />
    <text x="92" y="97" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">m</text>
    <CourseArrow :from="{ x: 212, y: 125 }" :to="{ x: 288, y: 125 }" stroke="var(--c-accent)" :stroke-width="2.4" />
    <text x="250" y="111" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">
      v<tspan dy="4" font-size="14">0</tspan>
    </text>
    <text x="30" y="100" text-anchor="middle" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">A</text>
    <text x="370" y="100" text-anchor="middle" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">B</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 142, y: 91 }" :to="{ x: 200, y: 91 }" stroke="var(--c-physics)" :stroke-width="2.4" />
      <text x="186" y="78" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-physics)">
        F<tspan dy="4" font-size="13">f</tspan>
      </text>
    </g>
    <g v-if="showLength">
      <line x1="43" y1="178" x2="357" y2="178" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <line x1="43" y1="172" x2="43" y2="184" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <line x1="357" y1="172" x2="357" y2="184" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <text x="200" y="206" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text-dim)">L</text>
    </g>
  </svg>
</template>
