<script setup lang="ts">
/** 第 25 页：滑块从 A 沿粗糙水平面滑行 L = 4 m 到 B，再冲上倾角 30° 的光滑斜面。 题目情境示意：水平段、斜面、A/B 点、初速度 v0 与斜面上的最大高度 h。 */
</script>

<template>
  <div class="slope-run">
    <svg viewBox="0 0 620 300" role="img" aria-label="滑块从 A 沿粗糙水平面滑到 B，再冲上 30 度光滑斜面的示意图">
      <defs>
        <linearGradient id="sr-ground" x1="30" y1="240" x2="300" y2="240" gradientUnits="userSpaceOnUse">
          <stop stop-color="#475569" />
          <stop offset="0.55" stop-color="#94a3b8" />
          <stop offset="1" stop-color="#64748b" />
        </linearGradient>
        <linearGradient id="sr-track" x1="40" y1="240" x2="490" y2="130" gradientUnits="userSpaceOnUse">
          <stop stop-color="#34d399" />
          <stop offset="0.45" stop-color="#5eead4" />
          <stop offset="1" stop-color="#e2a846" />
        </linearGradient>
        <linearGradient id="sr-block" x1="70" y1="210" x2="114" y2="240" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fde68a" />
          <stop offset="0.5" stop-color="#e2a846" />
          <stop offset="1" stop-color="#b45309" />
        </linearGradient>
        <radialGradient id="sr-aura" cx="0.5" cy="0.5" r="0.5">
          <stop stop-color="#34d399" stop-opacity="0.2" />
          <stop offset="1" stop-color="#34d399" stop-opacity="0" />
        </radialGradient>
        <filter id="sr-glow" x="-15%" y="-30%" width="130%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
        <clipPath id="sr-clip"><path d="M 508 240 L 566 200 L 544 171 Z" /></clipPath>
      </defs>
      <ellipse cx="280" cy="195" rx="210" ry="82" fill="url(#sr-aura)" opacity="0.36" />
      <path
        d="M 40 240 L 300 240 L 490 130.3"
        fill="none"
        stroke="#34d399"
        stroke-width="11"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.24"
        filter="url(#sr-glow)"
      />
      <SurfaceHatch
        :from="{ x: 30, y: 242 }"
        :to="{ x: 300, y: 242 }"
        side="below"
        :thickness="10"
        :gap="22"
        color="#94a3b8"
        :line-width="1.3"
        :hatch-width="1.3"
      />
      <SurfaceHatch :from="{ x: 300, y: 240 }" :to="{ x: 298, y: 262 }" side="left" :thickness="0" :gap="22" color="transparent" />
      <g transform="translate(300 240) rotate(-30)">
        <line x1="0" y1="2" x2="225" y2="2" stroke="#94a3b8" stroke-width="1.2" opacity="0.34" stroke-dasharray="5 6" />
        <line x1="0" y1="7" x2="225" y2="7" stroke="#64748b" stroke-width="1.4" opacity="0.32" stroke-dasharray="6 7" />
      </g>
      <line x1="40" y1="240" x2="300" y2="240" stroke="url(#sr-ground)" stroke-width="4.5" stroke-linecap="round" />
      <line x1="300" y1="240" x2="490" y2="130.3" stroke="url(#sr-track)" stroke-width="4.5" stroke-linecap="round" />
      <line x1="300" y1="240" x2="400" y2="240" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 7" stroke-linecap="round" />
      <path d="M 355 240 A 55 55 0 0 0 347.6 212.5" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" />
      <text x="358" y="232" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="#e2e8f0" stroke="#090d1a" stroke-width="3" paint-order="stroke">
        θ
      </text>
      <rect x="70" y="210" width="44" height="30" rx="6" fill="url(#sr-block)" stroke="#fde68a" stroke-width="1.6" />
      <path d="M 76 215 H 108" stroke="#fffbe6" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
      <text x="92" y="264" font-size="19" fill="#f1f5f9" font-weight="700" text-anchor="middle">A</text>
      <text x="300" y="264" font-size="19" fill="#f1f5f9" font-weight="700" text-anchor="middle">B</text>
      <CourseArrow :from="{ x: 150, y: 205 }" :to="{ x: 228, y: 205 }" stroke="#60a5fa" :stroke-width="3.6" />
      <text x="164" y="192" font-size="20" fill="#93c5fd" font-weight="600" stroke="#090d1a" stroke-width="3" paint-order="stroke">
        <tspan font-family="KaTeX_Math" font-style="italic">v</tspan><tspan font-family="KaTeX_Math" font-style="italic" font-size="14" dy="4">0</tspan>
      </text>
      <line x1="440" y1="159.2" x2="440" y2="240" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 6" stroke-linecap="round" />
      <line x1="433" y1="240" x2="447" y2="240" stroke="#94a3b8" stroke-width="1.8" />
      <text x="450" y="208" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="#f6c65b" font-weight="600">h</text>
      <g transform="translate(432.5 146.2) rotate(-30)">
        <rect x="-23" y="-15" width="46" height="30" rx="6" fill="#60a5fa" fill-opacity="0.13" stroke="#60a5fa" stroke-width="2.2" stroke-dasharray="5 4" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.slope-run {
  width: 100%;
  max-width: 620px;
  margin-inline: auto;
}

.slope-run svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
