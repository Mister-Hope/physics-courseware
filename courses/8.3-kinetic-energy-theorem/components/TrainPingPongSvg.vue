<script setup lang="ts">
/**
 * 「车厢里打乒乓球」示意图（参考系辨析）。
 *
 * 先问后答：两个车厢与人物常显（题目情境），分析标注按点击分步出现——
 *
 * - Step >= 1：以车厢为参考系，球来回两个 v 箭头（等长 → 速度大小相同）；
 * - Step >= 2：以地面为参考系，车厢速度 u、两个球速 u+v 与 u−v（都指向车厢前进方向）。
 *
 * ViewBox 880×142：P11 正文曾顶出 49.9px，提问压成一行（≈30px）+ 本图收高（≈36px）， 合计约 66px，留出约 16px 余量。
 */
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg
    viewBox="0 0 880 142"
    width="100%"
    style="max-width: 790px; margin-inline: auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="车厢里两人打乒乓球：以车厢为参考系球速大小相同；以地面为参考系球速都沿车厢前进方向"
  >
    <defs>
      <linearGradient id="tp-bg-l" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0f2747" />
        <stop offset="0.55" stop-color="#102a4d" />
        <stop offset="1" stop-color="#0b1830" />
      </linearGradient>
      <linearGradient id="tp-bg-r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1a2348" />
        <stop offset="0.55" stop-color="#152a50" />
        <stop offset="1" stop-color="#0b1730" />
      </linearGradient>
      <linearGradient id="tp-rim-l" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.7" />
        <stop offset="0.6" stop-color="#38bdf8" stop-opacity="0.22" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.14" />
      </linearGradient>
      <linearGradient id="tp-rim-r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a78bfa" stop-opacity="0.7" />
        <stop offset="0.6" stop-color="#60a5fa" stop-opacity="0.24" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient id="tp-head" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#94a3b8" />
      </radialGradient>
      <linearGradient id="tp-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.5" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
      <linearGradient id="tp-table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6ee7b7" />
        <stop offset="1" stop-color="#0d9488" />
      </linearGradient>
      <radialGradient id="tp-ball" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fffbe8" />
        <stop offset="0.4" stop-color="#fcd34d" />
        <stop offset="0.82" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="tp-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.65" />
        <stop offset="0.55" stop-color="#fbbf24" stop-opacity="0.2" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <filter id="tp-soft" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3" /></filter>
      <clipPath id="tp-clip-l"><rect x="18" y="18" width="392" height="100" rx="12" /></clipPath>
      <clipPath id="tp-clip-r"><rect x="453" y="18" width="392" height="100" rx="12" /></clipPath>
    </defs>

    <!-- ═══ 左：以车厢为参考系 ═══ -->
    <rect x="18" y="18" width="392" height="100" rx="12" fill="url(#tp-bg-l)" />
    <g clip-path="url(#tp-clip-l)">
      <ellipse cx="214" cy="78" rx="150" ry="42" fill="#3b82f6" opacity="0.16" filter="url(#tp-soft)" />
      <path d="M 26 32 H 402" stroke="#93c5fd" stroke-opacity="0.2" stroke-width="1.2" />
      <g fill="#dbeafe">
        <circle cx="62" cy="45" r="1" opacity="0.36" />
        <circle cx="170" cy="66" r="0.9" opacity="0.3" />
        <circle cx="390" cy="48" r="1.2" opacity="0.36" />
        <circle cx="342" cy="92" r="0.8" opacity="0.28" />
      </g>
    </g>
    <rect x="18" y="18" width="392" height="100" rx="12" fill="none" stroke="url(#tp-rim-l)" stroke-width="1.8" />

    <line x1="138" y1="106" x2="288" y2="106" stroke="#5eead4" stroke-width="8" stroke-linecap="round" opacity="0.2" filter="url(#tp-soft)" />
    <line x1="138" y1="106" x2="288" y2="106" stroke="url(#tp-table)" stroke-width="3.5" stroke-linecap="round" />
    <line x1="148" y1="106" x2="148" y2="116" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" />
    <line x1="278" y1="106" x2="278" y2="116" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" />
    <line x1="213" y1="88" x2="213" y2="106" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
    <line x1="202" y1="88" x2="224" y2="88" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" />

    <ellipse cx="92" cy="96" rx="14" ry="4" fill="#020617" opacity="0.42" />
    <rect x="86" y="77" width="12" height="26" rx="6" fill="url(#tp-body)" stroke="#dbeafe" stroke-opacity="0.5" stroke-width="1.2" />
    <circle cx="92" cy="70" r="7" fill="url(#tp-head)" stroke="#f8fafc" stroke-opacity="0.65" stroke-width="1.1" />
    <ellipse cx="332" cy="96" rx="14" ry="4" fill="#020617" opacity="0.42" />
    <rect x="326" y="77" width="12" height="26" rx="6" fill="url(#tp-body)" stroke="#dbeafe" stroke-opacity="0.5" stroke-width="1.2" />
    <circle cx="332" cy="70" r="7" fill="url(#tp-head)" stroke="#f8fafc" stroke-opacity="0.65" stroke-width="1.1" />

    <circle cx="213" cy="46" r="15" fill="url(#tp-halo)" class="tp-halo" />
    <circle cx="213" cy="46" r="5.4" fill="url(#tp-ball)" stroke="#fff7d6" stroke-opacity="0.75" stroke-width="0.9" />
    <text x="214" y="134" font-size="15" font-weight="600" fill="#dbeafe" text-anchor="middle" font-family="KaTeX_Main">以车厢为参考系</text>

    <g v-if="step >= 1">
      <CourseArrow :from="{ x: 108, y: 34 }" :to="{ x: 188, y: 34 }" stroke="var(--c-velocity)" :stroke-width="2.6" />
      <CourseArrow :from="{ x: 318, y: 34 }" :to="{ x: 238, y: 34 }" stroke="var(--c-velocity)" :stroke-width="2.6" />
      <text x="148" y="24" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#93c5fd" text-anchor="middle">v</text>
      <text x="278" y="24" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#93c5fd" text-anchor="middle">v</text>
    </g>

    <!-- ═══ 右：以地面为参考系 ═══ -->
    <rect x="453" y="18" width="392" height="100" rx="12" fill="url(#tp-bg-r)" />
    <g clip-path="url(#tp-clip-r)">
      <ellipse cx="649" cy="78" rx="150" ry="42" fill="#8b5cf6" opacity="0.15" filter="url(#tp-soft)" />
      <path d="M 461 32 H 837" stroke="#c4b5fd" stroke-opacity="0.2" stroke-width="1.2" />
      <g fill="#ede9fe">
        <circle cx="498" cy="46" r="1.1" opacity="0.34" />
        <circle cx="604" cy="66" r="0.9" opacity="0.3" />
        <circle cx="824" cy="48" r="1.2" opacity="0.34" />
        <circle cx="778" cy="93" r="0.8" opacity="0.28" />
      </g>
    </g>
    <rect x="453" y="18" width="392" height="100" rx="12" fill="none" stroke="url(#tp-rim-r)" stroke-width="1.8" />

    <line x1="573" y1="106" x2="723" y2="106" stroke="#5eead4" stroke-width="8" stroke-linecap="round" opacity="0.2" filter="url(#tp-soft)" />
    <line x1="573" y1="106" x2="723" y2="106" stroke="url(#tp-table)" stroke-width="3.5" stroke-linecap="round" />
    <line x1="583" y1="106" x2="583" y2="116" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" />
    <line x1="713" y1="106" x2="713" y2="116" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" />
    <line x1="648" y1="88" x2="648" y2="106" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
    <line x1="637" y1="88" x2="659" y2="88" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" />

    <ellipse cx="527" cy="96" rx="14" ry="4" fill="#020617" opacity="0.42" />
    <rect x="521" y="77" width="12" height="26" rx="6" fill="url(#tp-body)" stroke="#dbeafe" stroke-opacity="0.5" stroke-width="1.2" />
    <circle cx="527" cy="70" r="7" fill="url(#tp-head)" stroke="#f8fafc" stroke-opacity="0.65" stroke-width="1.1" />
    <ellipse cx="767" cy="96" rx="14" ry="4" fill="#020617" opacity="0.42" />
    <rect x="761" y="77" width="12" height="26" rx="6" fill="url(#tp-body)" stroke="#dbeafe" stroke-opacity="0.5" stroke-width="1.2" />
    <circle cx="767" cy="70" r="7" fill="url(#tp-head)" stroke="#f8fafc" stroke-opacity="0.65" stroke-width="1.1" />

    <circle cx="648" cy="46" r="15" fill="url(#tp-halo)" class="tp-halo tp-halo-r" />
    <circle cx="648" cy="46" r="5.4" fill="url(#tp-ball)" stroke="#fff7d6" stroke-opacity="0.75" stroke-width="0.9" />
    <text x="649" y="134" font-size="15" font-weight="600" fill="#e0e7ff" text-anchor="middle" font-family="KaTeX_Main">以地面为参考系</text>

    <g v-if="step >= 2">
      <CourseArrow :from="{ x: 700, y: 26 }" :to="{ x: 790, y: 26 }" stroke="#cbd5e1" :stroke-width="2.4" />
      <text x="745" y="17" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#e2e8f0" text-anchor="middle">u</text>
      <CourseArrow :from="{ x: 475, y: 34 }" :to="{ x: 635, y: 34 }" stroke="var(--c-velocity)" :stroke-width="2.6" />
      <text x="555" y="24" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#bfdbfe" text-anchor="middle">
        <tspan>u</tspan>
        <tspan font-family="KaTeX_Main" font-style="normal">+</tspan>
        <tspan>v</tspan>
      </text>
      <CourseArrow :from="{ x: 475, y: 54 }" :to="{ x: 575, y: 54 }" stroke="var(--c-velocity)" :stroke-width="2.6" />
      <text x="585" y="51" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#bfdbfe">
        <tspan>u</tspan>
        <tspan font-family="KaTeX_Main" font-style="normal">−</tspan>
        <tspan>v</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.tp-halo {
  transform-origin: center;
  transform-box: fill-box;
  animation: tp-glow 2.8s ease-in-out infinite;
}

.tp-halo-r {
  animation-delay: -1.4s;
}

@keyframes tp-glow {
  0%,
  100% {
    opacity: 0.65;
    transform: scale(0.9);
  }

  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tp-halo {
    animation: none;
  }
}
</style>
