<script setup lang="ts">
/** 第 24 页：倾角 θ = 37°、高 h = 1.2 m 的斜面，底端装有弹性挡板，物块从顶端由静止下滑。题目情境示意：斜面、物块、挡板、高度与倾角标注。 */
</script>

<template>
  <div class="incline-loop">
    <svg viewBox="0 0 520 300" role="img" aria-label="倾角 37 度、高 1.2 米的斜面，底端有弹性挡板，物块在顶端">
      <defs>
        <linearGradient id="il-body" x1="50" y1="250" x2="330" y2="40" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1d4ed8" stop-opacity="0.06" />
          <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.2" />
          <stop offset="1" stop-color="#a78bfa" stop-opacity="0.16" />
        </linearGradient>
        <linearGradient id="il-track" x1="50" y1="250" x2="330" y2="40" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f8fafc" />
          <stop offset="0.45" stop-color="#cbd5e1" />
          <stop offset="1" stop-color="#e2a846" />
        </linearGradient>
        <linearGradient id="il-block" x1="253" y1="47" x2="295" y2="78" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fff5cc" />
          <stop offset="0.42" stop-color="#f0b858" />
          <stop offset="1" stop-color="#b45309" />
        </linearGradient>
        <linearGradient id="il-bumper" x1="330" y1="250" x2="311" y2="224" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f472b6" />
          <stop offset="1" stop-color="#fda4af" />
        </linearGradient>
        <radialGradient id="il-aura" cx="0.5" cy="0.5" r="0.5">
          <stop stop-color="#60a5fa" stop-opacity="0.22" />
          <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
        </radialGradient>
        <filter id="il-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <ellipse cx="225" cy="155" rx="176" ry="128" fill="url(#il-aura)" opacity="0.5" />
      <polygon points="50,250 330,250 330,40" fill="url(#il-body)" />
      <line x1="64" y1="229.5" x2="314.4" y2="42" stroke="#cbd5e1" stroke-width="1.2" opacity="0.14" stroke-dasharray="4 8" />
      <line x1="78" y1="209" x2="298.9" y2="44" stroke="#cbd5e1" stroke-width="1.2" opacity="0.12" stroke-dasharray="4 8" />
      <SurfaceHatch :from="{ x: 24, y: 252 }" :to="{ x: 470, y: 252 }" side="below" :thickness="11" :gap="22" color="#94a3b8" />
      <line x1="50" y1="250" x2="330" y2="40" stroke="#60a5fa" stroke-width="10" stroke-linecap="round" opacity="0.26" filter="url(#il-glow)" />
      <line x1="50" y1="250" x2="330" y2="40" stroke="url(#il-track)" stroke-width="4" stroke-linecap="round" />
      <line x1="54" y1="246" x2="326" y2="42.5" stroke="#ffffff" stroke-width="1" opacity="0.45" stroke-dasharray="3 12" stroke-linecap="round" />
      <path d="M 100 250 A 50 50 0 0 0 90 220" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" />
      <text
        x="67"
        y="243"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="23"
        fill="#f1f5f9"
        font-weight="600"
        stroke="#090d1a"
        stroke-width="3"
        paint-order="stroke"
      >
        θ
      </text>
      <line x1="330" y1="250" x2="312" y2="226" stroke="#f472b6" stroke-width="11" stroke-linecap="round" opacity="0.32" filter="url(#il-glow)" />
      <line x1="330" y1="250" x2="312" y2="226" stroke="url(#il-bumper)" stroke-width="5.2" stroke-linecap="round" />
      <line x1="328" y1="246" x2="314.4" y2="228" stroke="#ffe4e6" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />
      <circle cx="330" cy="250" r="4.4" fill="#f472b6" />
      <line x1="360" y1="40" x2="360" y2="250" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 7" stroke-linecap="round" opacity="0.78" />
      <line x1="350" y1="40" x2="370" y2="40" stroke="#f6c65b" stroke-width="2.2" />
      <line x1="350" y1="250" x2="370" y2="250" stroke="#f6c65b" stroke-width="2.2" />
      <line x1="360" y1="40" x2="343" y2="41.3" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 5" />
      <rect x="378" y="131" width="122" height="38" rx="19" fill="#090d1a" fill-opacity="0.7" stroke="#e2a846" stroke-opacity="0.34" />
      <text x="391" y="157" font-size="21" fill="#f6c65b" font-weight="600">
        <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main"> = 1.2 m</tspan>
      </text>
      <g transform="translate(276 61.75) rotate(-36.87)">
        <rect x="-23" y="-15" width="46" height="30" rx="6" fill="url(#il-block)" stroke="#fde68a" stroke-width="1.6" />
        <path d="M -16 -9 H 16" stroke="#fffbe6" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
        <circle cx="-12" cy="3" r="2" fill="#92400e" opacity="0.35" />
        <circle cx="5" cy="4" r="2" fill="#92400e" opacity="0.35" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.incline-loop {
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
}

.incline-loop svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
