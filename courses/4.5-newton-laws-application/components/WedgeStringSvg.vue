<script setup lang="ts">
const { showForces = false } = defineProps<{
  showForces?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第一课时：θ=53° 光滑斜面体向右加速，物块用平行斜面的轻绳拴在顶端 -->
  <svg viewBox="0 0 420 300" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ws-wedge" x1="135" y1="42" x2="128" y2="268" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.36" />
        <stop offset="0.46" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.17" />
      </linearGradient>
      <linearGradient id="ws-rim" x1="60" y1="260" x2="210" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.55" />
        <stop offset="1" stop-color="var(--c-accent-light)" />
      </linearGradient>
      <linearGradient id="ws-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.62" />
        <stop offset="0.48" stop-color="var(--c-velocity)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 20, y: 260 }" :to="{ x: 380, y: 260 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <polygon points="60,260 210,260 210,60" fill="url(#ws-wedge)" stroke="url(#ws-rim)" stroke-width="2.6" stroke-linejoin="round" />
    <line x1="66" y1="254" x2="202" y2="66" stroke="var(--c-accent-light)" stroke-opacity="0.32" stroke-width="1.6" stroke-linecap="round" />
    <line x1="203" y1="68" x2="203" y2="252" stroke="var(--c-velocity-light)" stroke-opacity="0.22" stroke-width="1.4" stroke-linecap="round" />
    <line x1="102" y1="140" x2="210" y2="60" stroke="var(--c-neutral-200)" stroke-width="2.4" />
    <g transform="translate(120 180) rotate(-53.13)">
      <rect
        x="-28"
        y="-44"
        width="56"
        height="44"
        rx="4"
        fill="url(#ws-block)"
        stroke="var(--c-velocity-light)"
        stroke-width="2.4"
      />
      <line x1="-22" y1="-38" x2="22" y2="-38" stroke="#fff" stroke-opacity="0.34" stroke-width="2" stroke-linecap="round" />
    </g>
    <text x="103" y="172" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">m</text>
    <text x="100" y="247" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">θ</text>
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
