<script setup lang="ts">
const { showForces = false } = defineProps<{
  showForces?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第二课时：滑块以 v0 滑上光滑地面上的长木板 -->
  <svg viewBox="0 0 420 222" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <SurfaceHatch :from="{ x: 20, y: 172 }" :to="{ x: 400, y: 172 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <rect
      x="40"
      y="132"
      width="340"
      height="30"
      rx="4"
      fill="color-mix(in srgb, var(--c-surface-solid) 88%, transparent)"
      stroke="var(--c-accent)"
      stroke-width="2.2"
    />
    <text x="350" y="153" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">M</text>
    <rect
      x="72"
      y="88"
      width="62"
      height="44"
      rx="4"
      fill="color-mix(in srgb, var(--c-surface-solid) 88%, transparent)"
      stroke="var(--c-accent-2)"
      stroke-width="2.2"
    />
    <text x="103" y="80" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">m</text>
    <CourseArrow :from="{ x: 156, y: 110 }" :to="{ x: 240, y: 110 }" stroke="var(--c-velocity)" :stroke-width="2.4" />
    <text x="206" y="98" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-velocity)">
      v<tspan dy="4" font-size="14">0</tspan>
    </text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 103, y: 110 }" :to="{ x: 52, y: 110 }" stroke="var(--c-physics)" :stroke-width="2.4" />
      <text x="80" y="138" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-physics)">
        F<tspan dy="3" font-size="13">f</tspan>
      </text>
      <CourseArrow :from="{ x: 250, y: 147 }" :to="{ x: 300, y: 147 }" stroke="var(--c-physics)" :stroke-width="2.4" />
    </g>
  </svg>
</template>
