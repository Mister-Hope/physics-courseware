<template>
  <!-- 第 4 页（动能与重力势能的相互转化）：左为小球由 h1 落到 h2；右侧是同一小球在两个位置的能量条——
       重力势能（绿）随下落减少、动能（蓝）等量增加，两条柱的顶边同落在"总机械能"虚线上。
       视觉：深空玻璃面板 + 金属质感小球 + 渐变能量条 + 呼吸光晕。 -->
  <svg class="fig-fall-energy" viewBox="0 0 840 260" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fe-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16233f" />
        <stop offset="0.55" stop-color="#0d1730" />
        <stop offset="1" stop-color="#0a1122" />
      </linearGradient>
      <linearGradient id="fe-ep" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6ee7b7" />
        <stop offset="0.45" stop-color="#22c58b" />
        <stop offset="1" stop-color="#047857" />
      </linearGradient>
      <linearGradient id="fe-ek" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.45" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <radialGradient id="fe-ball" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="fe-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.75" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="fe-shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#020617" flood-opacity="0.55" />
      </filter>
      <filter id="fe-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <clipPath id="fe-clip-ep1"><rect x="430" y="66" width="110" height="154" rx="9" /></clipPath>
    </defs>

    <!-- 左：下落过程 -->
    <rect x="26" y="8" width="326" height="228" rx="20" fill="url(#fe-panel)" stroke="#334155" stroke-width="1.4" />
    <line x1="52" y1="220" x2="322" y2="220" stroke="url(#fe-ground)" stroke-width="3.4" stroke-linecap="round" />
    <defs>
      <linearGradient id="fe-ground" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="fe-rule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.08" />
        <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.85" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.08" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 56, y: 221 }" :to="{ x: 318, y: 221 }" side="below" :thickness="10" :gap="20" />

    <!-- 等高参考线 -->
    <line x1="56" y1="64" x2="302" y2="64" stroke="url(#fe-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <line x1="56" y1="164" x2="302" y2="164" stroke="url(#fe-rule)" stroke-width="1.6" stroke-dasharray="7 6" />
    <line x1="150" y1="64" x2="150" y2="220" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 7" opacity="0.58" />

    <!-- 高度尺 -->
    <line x1="86" y1="64" x2="86" y2="220" stroke="#94a3b8" stroke-width="1.4" opacity="0.55" />
    <line x1="80" y1="64" x2="96" y2="64" stroke="#94a3b8" stroke-width="1.4" opacity="0.7" />
    <line x1="80" y1="164" x2="96" y2="164" stroke="#94a3b8" stroke-width="1.4" opacity="0.7" />
    <line x1="80" y1="220" x2="96" y2="220" stroke="#94a3b8" stroke-width="1.4" opacity="0.7" />
    <text x="60" y="150" font-size="17" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h
      <tspan font-size="11" dy="3">1</tspan>
    </text>
    <text x="60" y="206" font-size="17" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h
      <tspan font-size="11" dy="3">2</tspan>
    </text>

    <!-- 两个位置的小球 -->
    <circle cx="150" cy="64" r="38" fill="url(#fe-halo)" class="fe-breathe" />
    <circle cx="150" cy="164" r="34" fill="url(#fe-halo)" opacity="0.75" />
    <circle cx="150" cy="64" r="16" fill="url(#fe-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="145" cy="58" rx="4.6" ry="2.8" fill="#ffffff" opacity="0.82" transform="rotate(-28 145 58)" />
    <circle cx="150" cy="164" r="16" fill="url(#fe-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="145" cy="158" rx="4.6" ry="2.8" fill="#ffffff" opacity="0.7" transform="rotate(-28 145 158)" />

    <!-- 速度箭头 -->
    <CourseArrow :from="{ x: 186, y: 94 }" :to="{ x: 186, y: 148 }" stroke="#93c5fd" :stroke-width="2.8" stroke-dasharray="8 6" />
    <text x="198" y="128" font-size="18" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>
    <!-- 运动轨迹微光 -->
    <line x1="186" y1="86" x2="186" y2="92" stroke="#93c5fd" stroke-width="2" opacity="0.5" />

    <text x="189" y="252" font-size="15" fill="#94a3b8" font-family="system-ui" text-anchor="middle">下落过程</text>

    <!-- 右：两个位置的能量条 -->
    <rect x="384" y="8" width="440" height="228" rx="20" fill="url(#fe-panel)" stroke="#334155" stroke-width="1.4" />
    <!-- 总机械能线 -->
    <line x1="408" y1="66" x2="800" y2="66" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="9 6" opacity="0.8" />
    <circle cx="408" cy="66" r="3.2" fill="#fbbf24" />
    <text x="798" y="56" font-size="16" fill="#fcd34d" font-family="system-ui" text-anchor="end" font-weight="600">总机械能</text>

    <!-- 状态 1：全部是重力势能 -->
    <g filter="url(#fe-shadow)">
      <rect x="430" y="66" width="110" height="154" rx="9" fill="url(#fe-ep)" />
    </g>
    <g clip-path="url(#fe-clip-ep1)">
      <rect x="435" y="71" width="100" height="5" rx="2.5" fill="#ffffff" opacity="0.38" />
      <rect x="435" y="71" width="14" height="140" rx="7" fill="#ffffff" opacity="0.10" />
    </g>
    <text x="485" y="156" font-size="21" fill="#f0fdf4" font-family="KaTeX_Main" text-anchor="middle">
      E
      <tspan font-size="14" dy="4">p</tspan>
    </text>

    <!-- 转化箭头 -->
    <CourseArrow :from="{ x: 558, y: 142 }" :to="{ x: 612, y: 142 }" stroke="#fbbf24" :stroke-width="2.8" />
    <text x="585" y="128" font-size="14" fill="#fcd34d" font-family="system-ui" text-anchor="middle">转化</text>

    <!-- 状态 2：重力势能减少、动能增加 -->
    <g filter="url(#fe-shadow)">
      <rect x="632" y="166" width="110" height="54" rx="9" fill="url(#fe-ep)" />
    </g>
    <rect x="637" y="171" width="100" height="4" rx="2" fill="#ffffff" opacity="0.34" />
    <text x="687" y="202" font-size="19" fill="#f0fdf4" font-family="KaTeX_Main" text-anchor="middle">
      E
      <tspan font-size="13" dy="4">p</tspan>
    </text>
    <g filter="url(#fe-shadow)">
      <rect x="632" y="66" width="110" height="100" rx="9" fill="url(#fe-ek)" />
    </g>
    <rect x="637" y="71" width="100" height="5" rx="2.5" fill="#ffffff" opacity="0.4" />
    <rect x="637" y="71" width="14" height="86" rx="7" fill="#ffffff" opacity="0.12" />
    <text x="687" y="126" font-size="21" fill="#eff6ff" font-family="KaTeX_Main" text-anchor="middle">
      E
      <tspan font-size="14" dy="4">k</tspan>
    </text>

    <!-- 底部基线 -->
    <line x1="418" y1="220" x2="790" y2="220" stroke="#64748b" stroke-width="1.6" opacity="0.7" />
    <text x="604" y="252" font-size="15" fill="#94a3b8" font-family="system-ui" text-anchor="middle">两个位置的能量条</text>
  </svg>
</template>

<style scoped>
.fig-fall-energy {
  display: block;
  width: 100%;
  height: auto;
}

.fe-breathe {
  animation: fe-breathe 3.2s ease-in-out infinite;
}

@keyframes fe-breathe {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fe-breathe {
    opacity: 0.8;
    animation: none;
  }
}
</style>
