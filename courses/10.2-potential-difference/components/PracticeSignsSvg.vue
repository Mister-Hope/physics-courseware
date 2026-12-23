<script setup lang="ts">
/** 第 15 页练习三：一条方向向左的电场线，A、B 两点，负电荷由 B 点移到 A 点。 */
</script>

<template>
  <svg viewBox="0 0 360 230" width="300" height="192">
    <defs>
      <linearGradient id="ps-wash" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.02" />
      </linearGradient>
      <radialGradient id="ps-charge" cx="0.32" cy="0.28" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-velocity-light)" />
        <stop offset="1" stop-color="var(--c-accent-2-glow)" />
      </radialGradient>
      <radialGradient id="ps-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ps-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-accent)" stop-opacity="0.35" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="20" y="38" width="320" height="132" rx="12" fill="url(#ps-wash)" />
    <line x1="24" y1="90" x2="336" y2="90" stroke="var(--c-field)" stroke-width="1.8" opacity="0.45" />
    <CourseArrow :from="{ x: 240, y: 90 }" :to="{ x: 170, y: 90 }" stroke="var(--c-field)" stroke-width="1.8" opacity="0.9" />
    <CourseArrow :from="{ x: 336, y: 90 }" :to="{ x: 266, y: 90 }" stroke="var(--c-field)" stroke-width="1.8" opacity="0.9" />
    <text x="24" y="52" fill="var(--c-field)" font-size="16">电场线</text>
    <circle cx="90" cy="90" r="14" fill="url(#ps-node)" />
    <circle cx="90" cy="90" r="5.5" fill="var(--c-neutral-200)" />
    <text x="90" y="68" text-anchor="middle" fill="var(--c-text-dim)" font-size="19" font-style="italic" font-family="KaTeX_Math">A</text>
    <circle cx="270" cy="90" r="22" fill="url(#ps-halo)" />
    <circle cx="270" cy="90" r="12" fill="url(#ps-charge)" stroke="var(--c-neutral-50)" stroke-width="1.4" />
    <ellipse cx="265.6" cy="85.4" rx="3.4" ry="2.2" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 266 85)" />
    <text x="270" y="95" text-anchor="middle" fill="var(--c-neutral-50)" font-size="18" font-weight="700">−</text>
    <text x="270" y="68" text-anchor="middle" fill="var(--c-text-dim)" font-size="19" font-style="italic" font-family="KaTeX_Math">B</text>
    <line x1="270" y1="106" x2="270" y2="150" stroke="var(--c-neutral-500)" stroke-width="1.1" stroke-dasharray="4 4" />
    <line x1="90" y1="106" x2="90" y2="150" stroke="var(--c-neutral-500)" stroke-width="1.1" stroke-dasharray="4 4" />
    <line x1="270" y1="150" x2="104" y2="150" stroke="var(--c-velocity)" stroke-width="8" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 270, y: 150 }" :to="{ x: 104, y: 150 }" stroke="var(--c-velocity)" stroke-width="2.2" stroke-dasharray="7 5" />
    <text x="182" y="174" text-anchor="middle" fill="var(--c-text-dim)" font-size="16">移动方向</text>
  </svg>
</template>
