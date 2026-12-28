<template>
  <!-- 第 6 页（两种下落）：左为真空中的自由下落，只受重力；右为有空气阻力的下落，重力之外还有阻力。
       两球都从 h1 落到 h2——重力做的功相同，而动能的变化不同。定性示意，不标数值。
       视觉：双玻璃卡片 + 渐变小球 + 力箭头微光 + 呼吸光晕。 -->
  <svg class="fig-fall-compare" viewBox="0 0 840 268" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fc-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16233f" />
        <stop offset="0.55" stop-color="#0d1730" />
        <stop offset="1" stop-color="#0a1122" />
      </linearGradient>
      <linearGradient id="fc-ground" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="fc-rule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.1" />
        <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.8" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.1" />
      </linearGradient>
      <radialGradient id="fc-ball" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="fc-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.55" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="fc-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <clipPath id="fc-clip-card-a"><rect x="14" y="8" width="400" height="248" rx="20" /></clipPath>
      <clipPath id="fc-clip-card-b"><rect x="426" y="8" width="400" height="248" rx="20" /></clipPath>
    </defs>

    <!-- 左卡：真空 -->
    <rect x="14" y="8" width="400" height="248" rx="20" fill="url(#fc-panel)" stroke="#334155" stroke-width="1.4" />
    <g clip-path="url(#fc-clip-card-a)">
      <circle cx="70" cy="88" r="1.6" fill="#93c5fd" opacity="0.5" />
      <circle cx="350" cy="72" r="1.3" fill="#93c5fd" opacity="0.45" />
      <circle cx="372" cy="128" r="1.1" fill="#93c5fd" opacity="0.4" />
      <circle cx="320" cy="200" r="1.2" fill="#93c5fd" opacity="0.3" />
      <circle cx="104" cy="146" r="1" fill="#93c5fd" opacity="0.35" />
      <circle cx="26" cy="8" r="90" fill="#3b82f6" opacity="0.08" />
    </g>
    <rect x="44" y="20" width="146" height="30" rx="15" fill="#3b82f6" fill-opacity="0.16" stroke="#60a5fa" stroke-opacity="0.5" stroke-width="1.2" />
    <text x="117" y="40" font-size="16" fill="#93c5fd" font-family="system-ui" text-anchor="middle" font-weight="600">真空中下落</text>

    <line x1="74" y1="98" x2="374" y2="98" stroke="url(#fc-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <line x1="74" y1="190" x2="374" y2="190" stroke="url(#fc-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <text x="40" y="94" font-size="16" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h
      <tspan font-size="10" dy="3">1</tspan>
    </text>
    <text x="40" y="188" font-size="16" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h
      <tspan font-size="10" dy="3">2</tspan>
    </text>

    <line x1="220" y1="98" x2="220" y2="226" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 7" opacity="0.55" />
    <line x1="70" y1="226" x2="374" y2="226" stroke="url(#fc-ground)" stroke-width="3.2" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 74, y: 227 }" :to="{ x: 370, y: 227 }" side="below" :thickness="8" :gap="18" />

    <circle cx="220" cy="98" r="32" fill="url(#fc-halo)" class="fc-breathe" />
    <circle cx="220" cy="98" r="15" fill="url(#fc-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="214" cy="92" rx="4.2" ry="2.6" fill="#ffffff" opacity="0.82" transform="rotate(-28 214 92)" />
    <circle cx="220" cy="190" r="15" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 5" opacity="0.6" />

    <CourseArrow :from="{ x: 220, y: 98 }" :to="{ x: 220, y: 170 }" stroke="#f87171" :stroke-width="3" />
    <text x="232" y="148" font-size="17" fill="#fca5a5" font-family="KaTeX_Math" font-style="italic" font-weight="600">G</text>
    <CourseArrow :from="{ x: 184, y: 108 }" :to="{ x: 184, y: 162 }" stroke="#93c5fd" :stroke-width="2.4" stroke-dasharray="6 5" />

    <!-- 右卡：空气阻力 -->
    <rect x="426" y="8" width="400" height="248" rx="20" fill="url(#fc-panel)" stroke="#334155" stroke-width="1.4" />
    <g clip-path="url(#fc-clip-card-b)">
      <circle cx="820" cy="8" r="90" fill="#f59e0b" opacity="0.06" />
      <path d="M 444 122 q 22 -8 46 0" fill="none" stroke="#93c5fd" stroke-width="2" opacity="0.16" stroke-linecap="round" />
      <path d="M 760 112 q 22 -8 46 0" fill="none" stroke="#93c5fd" stroke-width="2" opacity="0.18" stroke-linecap="round" />
      <path d="M 448 204 q 20 -7 42 0" fill="none" stroke="#93c5fd" stroke-width="2" opacity="0.13" stroke-linecap="round" />
      <path d="M 770 196 q 18 -6 38 0" fill="none" stroke="#93c5fd" stroke-width="2" opacity="0.15" stroke-linecap="round" />
    </g>
    <rect x="448" y="20" width="248" height="30" rx="15" fill="#f59e0b" fill-opacity="0.14" stroke="#fbbf24" stroke-opacity="0.5" stroke-width="1.2" />
    <text x="572" y="40" font-size="16" fill="#fcd34d" font-family="system-ui" text-anchor="middle" font-weight="600">空气中下落（有阻力）</text>

    <line x1="486" y1="98" x2="792" y2="98" stroke="url(#fc-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <line x1="486" y1="190" x2="792" y2="190" stroke="url(#fc-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <line x1="640" y1="98" x2="640" y2="226" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 7" opacity="0.55" />
    <line x1="482" y1="226" x2="786" y2="226" stroke="url(#fc-ground)" stroke-width="3.2" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 486, y: 227 }" :to="{ x: 782, y: 227 }" side="below" :thickness="8" :gap="18" />

    <circle cx="640" cy="98" r="32" fill="url(#fc-halo)" class="fc-breathe" />
    <circle cx="640" cy="98" r="15" fill="url(#fc-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="634" cy="92" rx="4.2" ry="2.6" fill="#ffffff" opacity="0.82" transform="rotate(-28 634 92)" />
    <circle cx="640" cy="190" r="15" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 5" opacity="0.6" />

    <g filter="url(#fc-glow)">
      <CourseArrow :from="{ x: 640, y: 98 }" :to="{ x: 640, y: 172 }" stroke="#f87171" :stroke-width="3" />
      <CourseArrow :from="{ x: 640, y: 98 }" :to="{ x: 640, y: 60 }" stroke="#2dd4bf" :stroke-width="3" />
    </g>
    <text x="652" y="152" font-size="17" fill="#fca5a5" font-family="KaTeX_Math" font-style="italic" font-weight="600">G</text>
    <text x="652" y="82" font-size="17" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      F
      <tspan font-size="11" dy="3">f</tspan>
    </text>
    <CourseArrow :from="{ x: 604, y: 108 }" :to="{ x: 604, y: 158 }" stroke="#93c5fd" :stroke-width="2.4" stroke-dasharray="6 5" />
  </svg>
</template>

<style scoped>
.fig-fall-compare {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
}

.fc-breathe {
  animation: fc-breathe 3.2s ease-in-out infinite;
}

@keyframes fc-breathe {
  0%,
  100% {
    opacity: 0.5;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fc-breathe {
    opacity: 0.75;
    animation: none;
  }
}
</style>
