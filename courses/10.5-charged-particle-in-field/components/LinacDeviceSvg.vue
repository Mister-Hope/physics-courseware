<script setup lang="ts">
/** 第 2 页引课：医用电子直线加速器原理示意——电子枪射出电子，经加速管加速后轰击重金属靶。点击后画出静电力。 */
defineProps<{ showForce?: boolean }>();
</script>

<template>
  <svg viewBox="0 0 460 250" width="460" height="250" font-family="Inter, system-ui, sans-serif">
    <defs>
      <linearGradient id="ld-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-surface-solid)" stop-opacity="0.95" />
        <stop offset="45%" stop-color="var(--c-surface-solid)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-surface-solid)" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="ld-tube-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.06" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.05" />
      </linearGradient>
      <radialGradient id="ld-burst" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ld-electron" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="100%" stop-color="var(--c-velocity)" />
      </radialGradient>
      <radialGradient id="ld-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.3" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="18" y="92" width="62" height="66" rx="13" fill="none" stroke="var(--c-velocity)" stroke-width="10" opacity="0.08" />
    <rect
      x="22"
      y="96"
      width="54"
      height="58"
      rx="9"
      fill="url(#ld-steel)"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
    />
    <line x1="30" y1="100" x2="72" y2="100" stroke="var(--c-neutral-50)" stroke-width="1.5" opacity="0.22" stroke-linecap="round" />
    <line x1="35" y1="112" x2="35" y2="138" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="52" y1="110" x2="52" y2="140" stroke="var(--c-text-dim)" stroke-width="2.4" />
    <line x1="62" y1="110" x2="62" y2="140" stroke="var(--c-text-dim)" stroke-width="2.4" />
    <path d="M 76 116 L 92 122 L 92 128 L 76 134 Z" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <rect x="92" y="103" width="284" height="44" rx="18" fill="url(#ld-tube-wash)" />
    <g stroke="var(--c-accent)" stroke-width="9" opacity="0.06" stroke-linecap="round">
      <line x1="92" y1="103" x2="376" y2="103" />
      <line x1="92" y1="147" x2="376" y2="147" />
    </g>
    <line x1="92" y1="103" x2="376" y2="103" stroke="var(--c-text-dim)" stroke-width="2" stroke-opacity="0.75" />
    <line x1="92" y1="147" x2="376" y2="147" stroke="var(--c-text-dim)" stroke-width="2" stroke-opacity="0.75" />
    <line x1="98" y1="101.6" x2="370" y2="101.6" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.16" stroke-linecap="round" />
    <g stroke="var(--c-text-dim)" stroke-width="2" stroke-opacity="0.8">
      <line x1="132" y1="103" x2="132" y2="147" />
      <line x1="172" y1="103" x2="172" y2="147" />
      <line x1="212" y1="103" x2="212" y2="147" />
      <line x1="252" y1="103" x2="252" y2="147" />
      <line x1="292" y1="103" x2="292" y2="147" />
      <line x1="332" y1="103" x2="332" y2="147" />
    </g>
    <line x1="96" y1="125" x2="386" y2="125" stroke="var(--c-accent)" stroke-width="18" opacity="0.07" stroke-linecap="round" />
    <line x1="96" y1="125" x2="386" y2="125" stroke="var(--c-accent)" stroke-width="8" opacity="0.12" stroke-linecap="round" />
    <CourseArrow :from="{ x: 96, y: 125 }" :to="{ x: 386, y: 125 }" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="7 5" opacity="0.85" />
    <ellipse cx="400" cy="125" rx="44" ry="54" fill="url(#ld-burst)" />
    <line x1="392" y1="96" x2="410" y2="146" stroke="var(--c-text)" stroke-width="6" stroke-linecap="round" />
    <line x1="392" y1="96" x2="400" y2="121" stroke="var(--c-accent)" stroke-width="6" stroke-linecap="round" />
    <text x="49" y="184" text-anchor="middle" fill="var(--c-text-dim)" font-size="14">电子枪</text>
    <text x="240" y="184" text-anchor="middle" fill="var(--c-text-dim)" font-size="14">加速管</text>
    <text x="392" y="184" text-anchor="middle" fill="var(--c-text-dim)" font-size="14">重金属靶</text>
    <g v-if="showForce">
      <circle cx="212" cy="125" r="20" fill="url(#ld-halo)" />
      <circle cx="212" cy="125" r="8" fill="url(#ld-electron)" stroke="var(--c-text)" stroke-width="1.2" />
      <text x="212" y="129" text-anchor="middle" fill="var(--c-text)" font-size="11" font-weight="700">−</text>
      <CourseArrow :from="{ x: 224, y: 125 }" :to="{ x: 276, y: 125 }" stroke="var(--c-force)" stroke-width="2.8" label="F" :label-dx="0" :label-dy="-14" />
    </g>
  </svg>
</template>
