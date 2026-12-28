<script setup lang="ts">
/**
 * 第 6 页示意图：天王星轨道"古怪"→ 算出新行星的位置 → 伽勒观测到海王星。
 *
 * Step 0：太阳、按万有引力定律算出的天王星理论轨道、实际观测到的位置（两条轨道对不上）； step 1：亚当斯与勒维耶算出的未知行星轨道与预言位置； step 2：1846 年伽勒在预言位置附近找到的海王星。
 */
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 440 246" xmlns="http://www.w3.org/2000/svg" role="img" class="nd-svg" aria-label="天王星轨道的偏差、算出的新行星轨道与海王星的预测位置">
    <defs>
      <radialGradient id="nd-bg" cx="30%" cy="48%" r="82%">
        <stop offset="0" stop-color="#14233f" />
        <stop offset="0.6" stop-color="#0a1327" />
        <stop offset="1" stop-color="#070c18" />
      </radialGradient>
      <radialGradient id="nd-sun-field" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.24" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="nd-theory" gradientUnits="userSpaceOnUse" x1="46" y1="48" x2="211" y2="160">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient id="nd-gold" gradientUnits="userSpaceOnUse" x1="180" y1="36" x2="300" y2="170">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="nd-observed" gradientUnits="userSpaceOnUse" x1="146" y1="72" x2="200" y2="90">
        <stop offset="0" stop-color="#bfdbfe" />
        <stop offset="1" stop-color="#60a5fa" />
      </linearGradient>
      <filter id="nd-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="nd-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    <!-- 深空观测窗 -->
    <rect x="2" y="2" width="436" height="242" rx="22" fill="url(#nd-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="28" cy="34" r="1.3" opacity="0.44" />
      <circle cx="400" cy="40" r="1.2" opacity="0.4" />
      <circle cx="414" cy="132" r="1.5" opacity="0.36" />
      <circle cx="380" cy="190" r="1.1" opacity="0.32" />
      <circle cx="184" cy="190" r="1.2" opacity="0.34" />
      <circle cx="408" cy="196" r="1" opacity="0.36" />
      <circle cx="356" cy="214" r="1" opacity="0.28" />
      <circle cx="376" cy="100" r="1" opacity="0.36" />
      <circle cx="20" cy="98" r="1.1" opacity="0.3" />
      <circle cx="414" cy="204" r="1" opacity="0.26" />
    </g>

    <!-- 太阳与它周围的金色柔光 -->
    <circle cx="46" cy="128" r="62" fill="url(#nd-sun-field)" />
    <circle cx="46" cy="128" :r="32" fill="#fbbf24" opacity="0.2" filter="url(#nd-soft)" />

    <!-- 万有引力定律算出的理论轨道（银灰虚线） -->
    <path d="M 46 48 A 165 80 0 0 1 46 208" fill="none" stroke="#e2a846" stroke-width="7" opacity="0.1" filter="url(#nd-soft)" />
    <path
      d="M 46 48 A 165 80 0 0 1 46 208"
      fill="none"
      stroke="url(#nd-theory)"
      stroke-width="2.2"
      stroke-dasharray="8 7"
      stroke-linecap="round"
      class="nd-dash"
    />

    <!-- 实际观测：蓝色轨迹与三个观测位置 -->
    <path d="M 146 72 L 160 64 L 176 70 L 188 80 L 196 88" fill="none" stroke="#60a5fa" stroke-width="9" opacity="0.22" filter="url(#nd-soft)" />
    <path
      d="M 146 72 L 160 64 L 176 70 L 188 80 L 196 88"
      fill="none"
      stroke="url(#nd-observed)"
      stroke-width="2.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <g fill="#e0f2fe" stroke="#3b82f6" stroke-width="1.4">
      <circle cx="146" cy="72" r="4" />
      <circle cx="160" cy="64" r="3.4" />
      <circle cx="188" cy="80" r="3.4" />
      <circle cx="196" cy="88" r="4.2" class="nd-blink" />
    </g>

    <CelestialSun :x="46" :y="128" :r="20" label="太阳" :label-size="15" />
    <circle cx="178" cy="73" :r="24" fill="#5eead4" opacity="0.2" filter="url(#nd-soft)" />
    <CelestialPlanet :x="178" :y="71" :r="14" variant="teal" :label="''" />
    <text
      x="168"
      y="106"
      text-anchor="middle"
      font-size="15"
      font-weight="600"
      fill="#99f6e4"
      stroke="#0b1328"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      天王星
    </text>

    <!-- 图例 -->
    <g transform="translate(26, 203)" font-size="13.5" fill="#cbd5e1">
      <line x1="0" y1="0" x2="26" y2="0" stroke="#a8b6c9" stroke-width="1.8" stroke-dasharray="6 5" stroke-linecap="round" />
      <text x="36" y="4.5">按万有引力定律算出的轨道</text>
      <line x1="0" y1="19" x2="26" y2="19" stroke="#60a5fa" stroke-width="2.8" stroke-linecap="round" />
      <circle cx="13" cy="19" r="2.6" fill="#e0f2fe" />
      <text x="36" y="23.5">实际观测到的位置</text>
    </g>

    <!-- 第 1 步：算出的未知行星轨道与预言位置 -->
    <g v-if="step >= 1">
      <path d="M 180.8 36.5 A 235 108 0 0 1 273 153" fill="none" stroke="#e2a846" stroke-width="9" opacity="0.16" filter="url(#nd-soft)" />
      <path
        d="M 180.8 36.5 A 235 108 0 0 1 273 153"
        fill="none"
        stroke="url(#nd-gold)"
        stroke-width="2.6"
        stroke-dasharray="11 8"
        stroke-linecap="round"
        class="nd-pred-orbit"
      />
      <text x="196" y="30" font-size="13.5" font-weight="600" fill="#fcd34d" stroke="#0b1328" stroke-width="3.4" paint-order="stroke" stroke-linejoin="round">
        亚当斯、勒维耶算出的轨道
      </text>
      <circle cx="249.5" cy="71" r="30" fill="#fbbf24" opacity="0.14" filter="url(#nd-soft)" class="nd-pulse" />
      <circle cx="249.5" cy="71" r="17" fill="#e2a846" fill-opacity="0.1" stroke="#fcd34d" stroke-width="1.9" stroke-dasharray="5 4" class="nd-pred-ring" />
      <path
        d="M 249.5 47 L 249.5 54 M 249.5 88 L 249.5 95 M 225.5 71 L 232.5 71 M 266.5 71 L 273.5 71"
        stroke="#fcd34d"
        stroke-width="1.5"
        stroke-linecap="round"
        opacity="0.8"
      />
      <text x="272" y="65" font-size="13.5" font-weight="600" fill="#fcd34d" stroke="#0b1328" stroke-width="3.4" paint-order="stroke" stroke-linejoin="round">
        预言位置
      </text>
    </g>

    <!-- 第 2 步：伽勒在预言位置附近发现海王星 -->
    <g v-if="step >= 2">
      <circle cx="249.5" cy="71" r="26" fill="#60a5fa" opacity="0.32" filter="url(#nd-soft)" class="nd-pulse" />
      <circle cx="249.5" cy="71" r="21" fill="none" stroke="#93c5fd" stroke-width="1.2" opacity="0.5" class="nd-ring" />
      <CelestialPlanet :x="249.5" :y="71" :r="14" variant="blue" label="海王星" :label-size="15" :label-dy="34" />
      <g transform="translate(247, 130)">
        <rect x="-128" y="-16" width="256" height="26" rx="13" fill="#0b1529" fill-opacity="0.82" stroke="#60a5fa" stroke-opacity="0.3" />
        <text x="0" y="1.5" text-anchor="middle" font-size="13" fill="#dbeafe">1846 年伽勒在预言位置附近找到它</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.nd-svg {
  display: block;
  width: 100%;
  height: auto;
}

.nd-dash {
  animation: nd-dash 8s linear infinite;
}

.nd-pred-orbit {
  animation: nd-pred 7s linear infinite;
}

.nd-pred-ring {
  animation: nd-ring 9s linear infinite;
}

.nd-pulse {
  animation: nd-pulse 3.2s ease-in-out infinite;
}

.nd-ring {
  animation: nd-breathe 3s ease-in-out infinite;
}

.nd-blink {
  animation: nd-blink 2.4s ease-in-out infinite;
}

@keyframes nd-dash {
  to {
    stroke-dashoffset: -30;
  }
}

@keyframes nd-pred {
  to {
    stroke-dashoffset: -38;
  }
}

@keyframes nd-ring {
  to {
    stroke-dashoffset: -36;
  }
}

@keyframes nd-pulse {
  0%,
  100% {
    opacity: 0.16;
  }

  50% {
    opacity: 0.42;
  }
}

@keyframes nd-breathe {
  0%,
  100% {
    opacity: 0.25;
  }

  50% {
    opacity: 0.8;
  }
}

@keyframes nd-blink {
  0%,
  100% {
    opacity: 0.72;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nd-dash,
  .nd-pred-orbit,
  .nd-pred-ring,
  .nd-pulse,
  .nd-ring,
  .nd-blink {
    animation: none;
  }
}
</style>
