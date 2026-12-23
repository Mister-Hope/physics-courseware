<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 9 页例题三：小车上倒 L 形支架悬挂单摆。支架抬高、小球挂在车身前方上方，
       球与车厢不接触（重力的箭头也落在车厢之外）；受力与加速度箭头受 showForces 控制 -->
  <svg viewBox="0 0 400 300" width="100%" style="max-width: 440px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cp-car" x1="0" y1="0" x2="0.92" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.74" />
        <stop offset="0.46" stop-color="var(--c-accent)" stop-opacity="0.64" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.56" />
      </linearGradient>
      <radialGradient id="cp-tire" cx="0.35" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-300)" />
        <stop offset="0.52" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <linearGradient id="cp-stand-v" x1="170" y1="180" x2="170" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-300)" />
      </linearGradient>
      <linearGradient id="cp-stand-h" x1="170" y1="56" x2="72" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-300)" />
        <stop offset="0.55" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <radialGradient id="cp-ball" cx="0.34" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-velocity-light)" />
        <stop offset="0.42" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="var(--c-accent-2)" />
      </radialGradient>
      <radialGradient id="cp-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.6" stop-color="var(--c-velocity)" stop-opacity="0.24" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 16, y: 252 }" :to="{ x: 384, y: 252 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <ellipse cx="235" cy="248" rx="112" ry="5" fill="#000" fill-opacity="0.28" />
    <rect
      x="140"
      y="180"
      width="190"
      height="44"
      rx="8"
      fill="url(#cp-car)"
      stroke="var(--c-accent-light)"
      stroke-width="2.4"
    />
    <line x1="152" y1="186" x2="320" y2="186" stroke="#fff" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round" />
    <circle cx="180" cy="236" r="16" fill="url(#cp-tire)" stroke="var(--c-neutral-300)" stroke-width="2" />
    <circle cx="290" cy="236" r="16" fill="url(#cp-tire)" stroke="var(--c-neutral-300)" stroke-width="2" />
    <circle cx="180" cy="236" r="7" fill="var(--c-surface-solid)" stroke="var(--c-neutral-300)" stroke-width="1.4" />
    <circle cx="290" cy="236" r="7" fill="var(--c-surface-solid)" stroke="var(--c-neutral-300)" stroke-width="1.4" />
    <circle cx="180" cy="236" r="2.6" fill="var(--c-accent)" />
    <circle cx="290" cy="236" r="2.6" fill="var(--c-accent)" />
    <line x1="170" y1="180" x2="170" y2="56" stroke="url(#cp-stand-v)" stroke-width="4.4" stroke-linecap="round" />
    <line x1="170" y1="56" x2="72" y2="56" stroke="url(#cp-stand-h)" stroke-width="4.4" stroke-linecap="round" />
    <circle cx="170" cy="56" r="4.2" fill="var(--c-neutral-200)" />
    <line x1="72" y1="56" x2="108" y2="155" stroke="var(--c-neutral-200)" stroke-width="2.4" />
    <line x1="72" y1="56" x2="72" y2="192" stroke="color-mix(in srgb, var(--c-text-dim) 55%, transparent)" stroke-width="1.4" stroke-dasharray="7 5" />
    <path d="M 72 102 A 46 46 0 0 1 87.7 99.2" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="62" y="106" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">θ</text>
    <circle cx="108" cy="155" r="20" fill="url(#cp-halo)" />
    <circle cx="108" cy="155" r="14" fill="url(#cp-ball)" stroke="var(--c-velocity-light)" stroke-width="2.2" />
    <ellipse cx="103" cy="150" rx="4.5" ry="2.6" fill="#fff" fill-opacity="0.4" transform="rotate(-32 103 150)" />
    <text x="126" y="161" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-velocity-light)">m</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 108, y: 155 }" :to="{ x: 108, y: 215 }" stroke="var(--c-force)" :stroke-width="3.4" />
      <text x="100" y="209" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-force)">mg</text>
      <CourseArrow :from="{ x: 108, y: 155 }" :to="{ x: 86.1, y: 95 }" stroke="var(--c-physics)" :stroke-width="3.4" />
      <text x="98" y="118" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-physics)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="11">T</tspan>
      </text>
      <line x1="108" y1="215" x2="86.1" y2="155" stroke="color-mix(in srgb, var(--c-text-dim) 50%, transparent)" stroke-width="1.4" stroke-dasharray="6 4" />
      <line x1="86.1" y1="95" x2="86.1" y2="155" stroke="color-mix(in srgb, var(--c-text-dim) 50%, transparent)" stroke-width="1.4" stroke-dasharray="6 4" />
      <CourseArrow :from="{ x: 108, y: 155 }" :to="{ x: 86.1, y: 155 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="78" y="160" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-velocity)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="11">合</tspan>
      </text>
      <CourseArrow :from="{ x: 198, y: 150 }" :to="{ x: 148, y: 150 }" stroke="var(--c-velocity)" :stroke-width="3" label="a" :label-dx="2" :label-dy="-13" />
    </g>
  </svg>
</template>
