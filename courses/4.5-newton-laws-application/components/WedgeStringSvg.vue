<script setup lang="ts">
const { showForces = false } = defineProps<{
  showForces?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第一课时：θ=53° 光滑斜面体向右加速，物块用平行斜面的轻绳拴在顶端 -->
  <svg viewBox="0 0 420 300" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <SurfaceHatch :from="{ x: 20, y: 260 }" :to="{ x: 380, y: 260 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <polygon points="60,260 210,260 210,60" fill="color-mix(in srgb, var(--c-accent) 12%, transparent)" stroke="var(--c-accent)" stroke-width="2.4" />
    <line x1="102" y1="140" x2="210" y2="60" stroke="var(--c-text)" stroke-width="2" />
    <g transform="translate(120 180) rotate(-53.13)">
      <rect
        x="-28"
        y="-44"
        width="56"
        height="44"
        rx="4"
        fill="color-mix(in srgb, var(--c-surface-solid) 88%, transparent)"
        stroke="var(--c-accent-2)"
        stroke-width="2.2"
      />
    </g>
    <text x="103" y="172" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">m</text>
    <text x="100" y="247" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text-dim)">θ</text>
    <CourseArrow :from="{ x: 250, y: 215 }" :to="{ x: 320, y: 215 }" stroke="var(--c-velocity)" :stroke-width="2.4" />
    <text x="288" y="205" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-velocity)">a</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 102, y: 167 }" :to="{ x: 138, y: 119 }" stroke="var(--c-physics)" :stroke-width="2.4" />
      <text x="146" y="118" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-physics)">F<tspan dy="4" font-size="13">T</tspan></text>
      <CourseArrow :from="{ x: 102, y: 167 }" :to="{ x: 102, y: 232 }" stroke="var(--c-physics)" :stroke-width="2.4" />
      <text x="112" y="228" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-physics)">G</text>
    </g>
  </svg>
</template>
