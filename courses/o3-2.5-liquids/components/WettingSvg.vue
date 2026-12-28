<!-- 2.5 液体 P7、P9：浸润/不浸润的液滴形状与管中液面弯曲 -->
<script setup lang="ts">
const { mode = "drops", step = 0 } = defineProps<{ mode?: "drops" | "meniscus"; step?: number }>();
</script>

<template>
  <svg v-if="mode === 'drops'" viewBox="0 0 440 230" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="wet-glass-top" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" stop-opacity="0.5" />
        <stop offset="50%" stop-color="#cbd5e1" stop-opacity="0.75" />
        <stop offset="100%" stop-color="#64748b" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="wet-wax-top" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#78350f" stop-opacity="0.65" />
        <stop offset="50%" stop-color="#d99a2b" stop-opacity="0.75" />
        <stop offset="100%" stop-color="#78350f" stop-opacity="0.65" />
      </linearGradient>
      <radialGradient id="wet-drop" cx="35%" cy="24%" r="80%">
        <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.88" />
        <stop offset="45%" stop-color="#60a5fa" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.32" />
      </radialGradient>
      <radialGradient id="wet-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="112" cy="140" rx="88" ry="58" fill="url(#wet-glow)" />
    <ellipse cx="328" cy="120" rx="58" ry="68" fill="url(#wet-glow)" />
    <rect x="20" y="150" width="185" height="12" rx="5" fill="url(#wet-glass-top)" stroke="rgba(148, 163, 184, 0.4)" stroke-width="1" />
    <rect x="235" y="150" width="185" height="12" rx="5" fill="url(#wet-wax-top)" stroke="rgba(226, 168, 70, 0.45)" stroke-width="1" />
    <line x1="30" y1="152" x2="190" y2="152" stroke="rgba(255, 255, 255, 0.36)" stroke-width="1.4" stroke-linecap="round" />
    <line x1="245" y1="152" x2="405" y2="152" stroke="rgba(255, 255, 255, 0.18)" stroke-width="1.4" stroke-linecap="round" />

    <path d="M 52 150 C 54 122 80 110 112 110 C 144 110 172 124 172 150 Z" fill="url(#wet-drop)" stroke="var(--c-velocity)" stroke-width="2.2" />
    <path
      d="M 80 124 C 94 115 115 112 132 116 C 148 119 160 128 164 140"
      fill="none"
      stroke="rgba(224, 242, 254, 0.8)"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <ellipse cx="146" cy="139" rx="10" ry="8" fill="rgba(224, 242, 254, 0.18)" />
    <path d="M 328 150 C 298 150 288 98 328 70 C 368 98 358 150 328 150 Z" fill="url(#wet-drop)" stroke="var(--c-velocity)" stroke-width="2.2" />
    <path d="M 304 112 Q 311 94 324 84" fill="none" stroke="rgba(224, 242, 254, 0.85)" stroke-width="3" stroke-linecap="round" />
    <ellipse cx="341" cy="126" rx="8" ry="12" fill="rgba(224, 242, 254, 0.16)" />
    <text x="112" y="192" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">洁净玻璃板</text>
    <text x="328" y="192" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">涂蜡玻璃板</text>
    <g v-if="step >= 1">
      <text x="112" y="36" font-size="16" fill="var(--c-accent)" text-anchor="middle">水扩散、附着在玻璃上</text>
    </g>
    <g v-if="step >= 2">
      <text x="328" y="36" font-size="16" fill="var(--c-accent)" text-anchor="middle">水不附着，聚成水珠</text>
    </g>
  </svg>

  <svg v-else viewBox="0 0 440 246" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="wet-men-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.18" />
      </linearGradient>
      <linearGradient id="wet-men-rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" stop-opacity="0.7" />
        <stop offset="35%" stop-color="#e2e8f0" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#64748b" stop-opacity="0.7" />
      </linearGradient>
      <linearGradient id="wet-men-stop" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#92400e" stop-opacity="0.55" />
        <stop offset="50%" stop-color="#e2a846" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#92400e" stop-opacity="0.55" />
      </linearGradient>
    </defs>
    <g stroke="url(#wet-men-rim)" stroke-width="3.4" fill="none">
      <line x1="100" y1="58" x2="100" y2="202" />
      <line x1="210" y1="58" x2="210" y2="202" />
      <line x1="250" y1="58" x2="250" y2="202" />
      <line x1="360" y1="58" x2="360" y2="202" />
    </g>
    <g stroke="rgba(255, 255, 255, 0.16)" stroke-width="1" fill="none">
      <line x1="104" y1="70" x2="104" y2="196" />
      <line x1="254" y1="70" x2="254" y2="196" />
    </g>
    <rect x="100" y="40" width="110" height="18" rx="5" fill="url(#wet-men-stop)" stroke="var(--c-accent)" stroke-width="1.6" />
    <rect x="250" y="40" width="110" height="18" rx="5" fill="url(#wet-men-stop)" stroke="var(--c-accent)" stroke-width="1.6" />
    <path d="M 101.5 94 Q 155 122 208.5 94 L 208.5 200 L 101.5 200 Z" fill="url(#wet-men-water)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <path d="M 101.5 94 Q 155 122 208.5 94" fill="none" stroke="#bfdbfe" stroke-width="2.6" stroke-linecap="round" />
    <path d="M 251.5 120 Q 305 90 358.5 120 L 358.5 200 L 251.5 200 Z" fill="url(#wet-men-water)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <path d="M 251.5 120 Q 305 90 358.5 120" fill="none" stroke="#bfdbfe" stroke-width="2.6" stroke-linecap="round" />
    <path d="M 112 110 L 112 194 M 262 132 L 262 194" stroke="rgba(224, 242, 254, 0.22)" stroke-width="3" stroke-linecap="round" />
    <text x="155" y="64" font-size="15" fill="var(--c-text)" text-anchor="middle">水 · 玻璃</text>
    <text x="305" y="64" font-size="15" fill="var(--c-text)" text-anchor="middle">水银 · 玻璃</text>

    <g v-if="step >= 1">
      <text x="155" y="226" font-size="16" fill="var(--c-accent)" text-anchor="middle">浸润：液面向上弯</text>
    </g>
    <g v-if="step >= 2">
      <text x="305" y="226" font-size="16" fill="var(--c-accent)" text-anchor="middle">不浸润：液面向下弯</text>
    </g>
  </svg>
</template>
