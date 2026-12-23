<!-- 4.5 光的衍射：封面装饰（单缝与衍射波前） -->
<template>
  <svg viewBox="0 0 320 200" width="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="df-cov-slit" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.55" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <radialGradient id="df-cov-source" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fff3c4" stop-opacity="0.8" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line v-for="w in waveX" :key="w.x" :x1="w.x" y1="34" :x2="w.x" y2="166" stroke="var(--c-accent-2)" stroke-width="1.6" :opacity="w.o" />
    <rect x="132" y="20" width="12" height="72" rx="3" fill="url(#df-cov-slit)" stroke="#cbd5e1" stroke-width="1" />
    <rect x="132" y="108" width="12" height="72" rx="3" fill="url(#df-cov-slit)" stroke="#cbd5e1" stroke-width="1" />
    <circle cx="138" cy="100" r="21" fill="url(#df-cov-source)" />
    <circle cx="138" cy="100" r="4" fill="#fbbf24" stroke="#fff3c4" stroke-width="1" />
    <g fill="none" stroke-linecap="round" opacity="0.14" stroke-width="8">
      <path d="M 148 100 C 186 86 218 62 250 34" stroke="#e2a846" />
      <path d="M 148 100 C 192 98 234 98 286 98" stroke="#e2a846" />
      <path d="M 148 100 C 186 114 218 138 250 166" stroke="#60a5fa" />
    </g>
    <path d="M 148 100 C 186 86 218 62 250 34" fill="none" stroke="#e2a846" stroke-width="1.8" opacity="0.82" />
    <path d="M 148 100 C 192 98 234 98 286 98" fill="none" stroke="#fbbf24" stroke-width="2.1" opacity="0.98" />
    <path d="M 148 100 C 186 114 218 138 250 166" fill="none" stroke="#60a5fa" stroke-width="1.8" opacity="0.82" />
    <path d="M 148 100 C 178 94 204 82 228 62" fill="none" stroke="#60a5fa" stroke-width="1.2" opacity="0.55" />
    <path d="M 148 100 C 178 106 204 118 228 138" fill="none" stroke="#60a5fa" stroke-width="1.2" opacity="0.55" />
    <line x1="18" y1="184" x2="302" y2="184" stroke="var(--c-neutral-500)" stroke-width="1" opacity="0.55" />
    <circle cx="250" cy="34" r="2.5" fill="var(--c-accent)" opacity="0.9" />
    <circle cx="286" cy="98" r="2.5" fill="var(--c-accent)" opacity="0.9" />
    <circle cx="250" cy="166" r="2.5" fill="var(--c-accent-2)" opacity="0.9" />
  </svg>
</template>

<script setup lang="ts">
const waveX = [
  { x: 28, o: 0.26 },
  { x: 52, o: 0.36 },
  { x: 76, o: 0.48 },
  { x: 100, o: 0.62 },
];
</script>
