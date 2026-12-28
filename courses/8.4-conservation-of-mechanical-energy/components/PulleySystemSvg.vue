<template>
  <!-- 第 20 页（滑轮组为例题图）：定滑轮两侧由轻绳悬挂 A、B 两物块，A 下降、B 上升。
       视觉：渐变银边滑轮（轮辐 + 轴心）、发光绳段、渐变金属物块、带微光的运动箭头。 -->
  <svg class="pulley-system" viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滑轮两侧分别悬挂 A、B 两物块，A 下降、B 上升">
    <defs>
      <linearGradient id="pe-ceil" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <radialGradient id="pe-wheel" cx="0.36" cy="0.3" r="0.85">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#334155" />
        <stop offset="1" stop-color="#0f172a" />
      </radialGradient>
      <linearGradient id="pe-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#fbbf24" />
      </linearGradient>
      <linearGradient id="pe-block-a" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="pe-block-b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.45" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <linearGradient id="pe-rope" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#fde68a" />
      </linearGradient>
      <radialGradient id="pe-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="pe-shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#020617" flood-opacity="0.6" />
      </filter>
      <filter id="pe-glow" x="-70%" y="-70%" width="240%" height="240%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="pe-glow-soft" x="-70%" y="-70%" width="240%" height="240%">
        <feGaussianBlur stdDeviation="1.8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- 天花板 + 吊架 -->
    <circle cx="210" cy="76" r="74" fill="url(#pe-halo)" class="pe-breathe" />
    <line x1="66" y1="26" x2="354" y2="26" stroke="url(#pe-ceil)" stroke-width="3.4" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 70, y: 24 }" :to="{ x: 350, y: 24 }" side="above" :thickness="12" :gap="22" :line-width="1.8" />
    <rect x="198" y="22" width="24" height="12" rx="3" fill="#94a3b8" stroke="#cbd5e1" stroke-width="1.2" />
    <line x1="210" y1="26" x2="210" y2="76" stroke="#cbd5e1" stroke-width="3.4" stroke-linecap="round" />

    <!-- 滑轮 -->
    <g filter="url(#pe-shadow)">
      <circle cx="210" cy="76" r="42" fill="url(#pe-wheel)" stroke="url(#pe-rim)" stroke-width="4.6" />
      <g stroke="#94a3b8" stroke-width="2" opacity="0.35">
        <line x1="210" y1="42" x2="210" y2="110" />
        <line x1="176" y1="76" x2="244" y2="76" />
        <line x1="186" y1="52" x2="234" y2="100" />
        <line x1="234" y1="52" x2="186" y2="100" />
      </g>
      <path d="M 178 62 A 38 38 0 0 1 214 38" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.4" />
      <circle cx="210" cy="76" r="10" fill="#1e293b" stroke="#e2e8f0" stroke-width="2.6" />
      <circle cx="210" cy="76" r="3.6" fill="#fbbf24" />
    </g>

    <!-- 绳子（绕过滑轮上半圈） -->
    <path d="M 168 112 L 168 76 A 42 42 0 0 1 252 76 L 252 112" fill="none" stroke="url(#pe-rope)" stroke-width="3.4" stroke-linecap="round" />
    <path
      class="pe-flow"
      d="M 168 112 L 168 76 A 42 42 0 0 1 252 76 L 252 112"
      fill="none"
      stroke="#fffbeb"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-dasharray="3 24"
      opacity="0.85"
    />

    <!-- 物块 A（金） -->
    <g filter="url(#pe-shadow)">
      <rect x="139" y="112" width="58" height="46" rx="9" fill="url(#pe-block-a)" stroke="#fde68a" stroke-width="2.2" />
      <rect x="145" y="117" width="46" height="5" rx="2.5" fill="#ffffff" opacity="0.45" />
    </g>
    <text x="168" y="147" text-anchor="middle" font-size="24" font-family="KaTeX_Main" font-weight="700" fill="#1e293b">A</text>

    <!-- 物块 B（蓝） -->
    <g filter="url(#pe-shadow)">
      <rect x="223" y="112" width="58" height="46" rx="9" fill="url(#pe-block-b)" stroke="#bfdbfe" stroke-width="2.2" />
      <rect x="229" y="117" width="46" height="5" rx="2.5" fill="#ffffff" opacity="0.45" />
    </g>
    <text x="252" y="147" text-anchor="middle" font-size="24" font-family="KaTeX_Main" font-weight="700" fill="#f8fafc">B</text>

    <!-- 运动方向：A 下降、B 上升 -->
    <g filter="url(#pe-glow-soft)">
      <CourseArrow :from="{ x: 116, y: 120 }" :to="{ x: 116, y: 176 }" stroke="#7dd3fc" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 304, y: 170 }" :to="{ x: 304, y: 114 }" stroke="#7dd3fc" :stroke-width="3.2" />
    </g>
    <line x1="100" y1="132" x2="100" y2="164" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 6" opacity="0.4" />
    <line x1="320" y1="126" x2="320" y2="158" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 6" opacity="0.4" />
    <text x="116" y="200" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="#bae6fd" font-weight="500">下降</text>
    <text x="304" y="200" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="#bae6fd" font-weight="500">上升</text>
  </svg>
</template>

<style scoped>
.pulley-system {
  display: block;

  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}

.pe-breathe {
  animation: pe-breathe 3.4s ease-in-out infinite;
}

.pe-flow {
  animation: pe-flow 2.6s linear infinite;
}

@keyframes pe-breathe {
  0%,
  100% {
    opacity: 0.5;
  }

  50% {
    opacity: 1;
  }
}

@keyframes pe-flow {
  0% {
    opacity: 0;
    stroke-dashoffset: 54;
  }

  20% {
    opacity: 0.85;
  }

  80% {
    opacity: 0.85;
  }

  100% {
    opacity: 0;
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pe-breathe,
  .pe-flow {
    animation: none;
  }
}
</style>
