<template>
  <!-- 第 18 页（小结）：动能与势能的双向转化——重力（或弹力）做正功时势能转化为动能，
       做负功时动能转化为势能；只有重力或系统内弹力做功时，两者之和不变。
       视觉：一蓝一绿两块发光的能量卡 + 双向流光箭头 + 动能小球与势能高处的图标。 -->
  <svg class="fig-energy-flow" viewBox="0 0 840 236" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ef-card-k" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1e3a8a" stop-opacity="0.75" />
        <stop offset="0.55" stop-color="#172554" stop-opacity="0.85" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.9" />
      </linearGradient>
      <linearGradient id="ef-card-p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#065f46" stop-opacity="0.78" />
        <stop offset="0.55" stop-color="#064e3b" stop-opacity="0.82" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.9" />
      </linearGradient>
      <radialGradient id="ef-ball" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="ef-halo-b" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.55" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ef-halo-g" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.5" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ef-amber" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.45" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <filter id="ef-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="ef-shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#020617" flood-opacity="0.45" />
      </filter>
    </defs>

    <!-- 动能卡 -->
    <rect
      x="54"
      y="44"
      width="240"
      height="114"
      rx="22"
      fill="url(#ef-card-k)"
      stroke="#60a5fa"
      stroke-opacity="0.65"
      stroke-width="1.8"
      filter="url(#ef-shadow)"
    />
    <rect x="62" y="52" width="224" height="14" rx="7" fill="#ffffff" opacity="0.06" />
    <circle cx="110" cy="102" r="36" fill="url(#ef-halo-b)" class="ef-breathe" />
    <line x1="66" y1="86" x2="92" y2="86" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round" opacity="0.55" />
    <line x1="58" y1="102" x2="92" y2="102" stroke="#93c5fd" stroke-width="2.6" stroke-linecap="round" opacity="0.7" />
    <line x1="68" y1="118" x2="92" y2="118" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round" opacity="0.5" />
    <circle cx="110" cy="102" r="16" fill="url(#ef-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="104" cy="96" rx="4" ry="2.5" fill="#ffffff" opacity="0.8" transform="rotate(-28 104 96)" />
    <text x="152" y="96" font-size="22" fill="#dbeafe" font-family="system-ui" font-weight="600">动能</text>
    <text x="152" y="134" font-size="24" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      E
      <tspan font-size="15" dy="4">k</tspan>
    </text>

    <!-- 势能卡 -->
    <rect
      x="546"
      y="44"
      width="240"
      height="114"
      rx="22"
      fill="url(#ef-card-p)"
      stroke="#34d399"
      stroke-opacity="0.65"
      stroke-width="1.8"
      filter="url(#ef-shadow)"
    />
    <rect x="554" y="52" width="224" height="14" rx="7" fill="#ffffff" opacity="0.06" />
    <circle cx="606" cy="98" r="38" fill="url(#ef-halo-g)" class="ef-breathe" />
    <!-- 高处小球与高度基准线 -->
    <line x1="572" y1="130" x2="642" y2="130" stroke="#6ee7b7" stroke-width="2.2" stroke-linecap="round" opacity="0.8" />
    <line x1="580" y1="130" x2="574" y2="137" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
    <line x1="592" y1="130" x2="586" y2="137" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
    <line x1="604" y1="130" x2="598" y2="137" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
    <line x1="616" y1="130" x2="610" y2="137" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
    <line x1="628" y1="130" x2="622" y2="137" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
    <line x1="606" y1="86" x2="606" y2="128" stroke="#6ee7b7" stroke-width="1.8" stroke-dasharray="4 5" opacity="0.7" />
    <circle cx="606" cy="84" r="14" fill="url(#ef-amber)" stroke="#fde68a" stroke-width="1.6" />
    <ellipse cx="601" cy="79" rx="3.8" ry="2.4" fill="#ffffff" opacity="0.8" transform="rotate(-28 601 79)" />
    <text x="650" y="96" font-size="22" fill="#d1fae5" font-family="system-ui" font-weight="600">势能</text>
    <text x="650" y="134" font-size="24" fill="#6ee7b7" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      E
      <tspan font-size="15" dy="4">p</tspan>
    </text>

    <!-- 双向转化箭头 -->
    <g filter="url(#ef-glow)">
      <CourseArrow :from="{ x: 314, y: 82 }" :to="{ x: 528, y: 82 }" stroke="#fbbf24" :stroke-width="3.4" />
      <CourseArrow :from="{ x: 528, y: 132 }" :to="{ x: 314, y: 132 }" stroke="#fbbf24" :stroke-width="3.4" />
    </g>
    <circle class="ef-dot ef-dot-a" cx="336" cy="82" r="2.8" fill="#fef3c7" />
    <circle class="ef-dot ef-dot-b" cx="506" cy="132" r="2.8" fill="#fef3c7" />
    <text x="420" y="62" font-size="17" fill="#fcd34d" font-family="system-ui" text-anchor="middle" font-weight="500">重力或弹力做正功</text>
    <text x="420" y="168" font-size="17" fill="#fcd34d" font-family="system-ui" text-anchor="middle" font-weight="500">重力或弹力做负功</text>

    <!-- 守恒结论 -->
    <line x1="70" y1="198" x2="770" y2="198" stroke="#e2a846" stroke-width="1.8" stroke-dasharray="8 6" opacity="0.5" />
    <text x="420" y="224" font-size="16.5" fill="#fcd34d" font-family="system-ui" text-anchor="middle">只有重力或系统内弹力做功时，两者之和保持不变</text>
  </svg>
</template>

<style scoped>
.fig-energy-flow {
  display: block;
  width: 100%;
  min-width: 660px;
  height: auto;
}

.ef-breathe {
  animation: ef-breathe 3.2s ease-in-out infinite;
}

.ef-dot-a {
  animation: ef-dot-a 2.4s linear infinite;
}

.ef-dot-b {
  animation: ef-dot-b 2.4s linear infinite;
}

@keyframes ef-breathe {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@keyframes ef-dot-a {
  0% {
    opacity: 0;
    transform: translateX(0);
  }

  15%,
  85% {
    opacity: 0.9;
  }

  100% {
    opacity: 0;
    transform: translateX(170px);
  }
}

@keyframes ef-dot-b {
  0% {
    opacity: 0;
    transform: translateX(0);
  }

  15%,
  85% {
    opacity: 0.9;
  }

  100% {
    opacity: 0;
    transform: translateX(-170px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ef-breathe,
  .ef-dot-a,
  .ef-dot-b {
    animation: none;
  }
}
</style>
