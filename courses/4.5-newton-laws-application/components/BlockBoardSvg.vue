<script setup lang="ts">
const { showForces = false } = defineProps<{
  showForces?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第二课时：滑块以 v0 滑上光滑地面上的长木板 -->
  <svg viewBox="0 0 420 222" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bkb-board" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.52" />
        <stop offset="0.45" stop-color="var(--c-accent)" stop-opacity="0.42" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.36" />
      </linearGradient>
      <linearGradient id="bkb-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.56" />
        <stop offset="0.46" stop-color="var(--c-velocity)" stop-opacity="0.46" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.4" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 20, y: 172 }" :to="{ x: 400, y: 172 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <ellipse cx="210" cy="171" rx="168" ry="3" fill="#000" fill-opacity="0.26" />
    <rect
      x="40"
      y="132"
      width="340"
      height="30"
      rx="4"
      fill="url(#bkb-board)"
      stroke="var(--c-accent-light)"
      stroke-width="2.4"
    />
    <line x1="54" y1="137.5" x2="366" y2="137.5" stroke="#fff" stroke-opacity="0.26" stroke-width="1.4" stroke-linecap="round" />
    <path d="M 74 155 C 122 151 166 159 210 155 S 298 151 342 155" fill="none" stroke="var(--c-accent-light)" stroke-opacity="0.22" stroke-width="1.2" stroke-linecap="round" />
    <text x="350" y="153" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-light)">M</text>
    <rect
      x="72"
      y="88"
      width="62"
      height="44"
      rx="4"
      fill="url(#bkb-block)"
      stroke="var(--c-velocity-light)"
      stroke-width="2.4"
    />
    <line x1="80" y1="94" x2="126" y2="94" stroke="#fff" stroke-opacity="0.32" stroke-width="1.8" stroke-linecap="round" />
    <text x="103" y="80" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">m</text>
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
