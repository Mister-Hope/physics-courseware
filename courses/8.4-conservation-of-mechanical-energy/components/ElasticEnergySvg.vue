<template>
  <!-- 第 5 页（弹性势能与动能 · 机械能）：弹性形变恢复时弹力做正功，弹性势能转化为动能——
       左为竖直弹簧把小球弹起，右为跳板把小球弹起。定性示意，不标数值。
       视觉：双玻璃卡片 + 渐变弹簧/跳板 + 高光小球 + 呼吸光晕。 -->
  <svg class="fig-elastic-energy" viewBox="0 0 840 252" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ee-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16233f" />
        <stop offset="0.55" stop-color="#0d1730" />
        <stop offset="1" stop-color="#0a1122" />
      </linearGradient>
      <linearGradient id="ee-ground" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="ee-spring" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#059669" />
        <stop offset="0.55" stop-color="#34d399" />
        <stop offset="1" stop-color="#a7f3d0" />
      </linearGradient>
      <linearGradient id="ee-board" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b45309" />
        <stop offset="0.5" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#fde68a" />
      </linearGradient>
      <linearGradient id="ee-post" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <radialGradient id="ee-ball" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="ee-halo-green" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#34d399" stop-opacity="0.65" />
        <stop offset="1" stop-color="#34d399" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ee-halo-blue" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.65" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="ee-shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#020617" flood-opacity="0.5" />
      </filter>
      <filter id="ee-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="3.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- 左卡：弹簧恢复原状 -->
    <rect x="14" y="8" width="400" height="236" rx="20" fill="url(#ee-panel)" stroke="#334155" stroke-width="1.4" />
    <rect x="70" y="24" width="152" height="30" rx="15" fill="#10b981" fill-opacity="0.14" stroke="#34d399" stroke-opacity="0.5" stroke-width="1.2" />
    <text x="146" y="45" font-size="16" fill="#6ee7b7" font-family="system-ui" text-anchor="middle" font-weight="600">弹簧恢复原状</text>

    <line x1="44" y1="198" x2="384" y2="198" stroke="url(#ee-ground)" stroke-width="3.4" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 48, y: 199 }" :to="{ x: 380, y: 199 }" side="below" :thickness="10" :gap="20" />

    <!-- 弹簧（绿色渐变，带微光） -->
    <path
      d="M 214 197 L 214 190 L 228 186 L 200 180 L 228 174 L 200 168 L 228 162 L 200 156 L 214 152 L 214 161"
      fill="none"
      stroke="url(#ee-spring)"
      stroke-width="3.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      filter="url(#ee-glow)"
    />
    <!-- 固定端小底座 -->
    <rect x="200" y="195" width="28" height="6" rx="3" fill="#64748b" />

    <circle cx="214" cy="146" r="34" fill="url(#ee-halo-blue)" class="ee-breathe" />
    <circle cx="214" cy="146" r="15" fill="url(#ee-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="208" cy="140" rx="4.4" ry="2.6" fill="#ffffff" opacity="0.82" transform="rotate(-28 208 140)" />

    <!-- 弹力从球心向上；速度在右侧 -->
    <CourseArrow :from="{ x: 214, y: 146 }" :to="{ x: 214, y: 102 }" stroke="#34d399" :stroke-width="3.2" />
    <text x="228" y="122" font-size="17" fill="#6ee7b7" font-family="KaTeX_Math" font-style="italic">
      F
      <tspan font-size="11" dy="3" font-family="system-ui" font-style="normal" font-weight="600">弹</tspan>
    </text>
    <CourseArrow :from="{ x: 266, y: 144 }" :to="{ x: 266, y: 84 }" stroke="#60a5fa" :stroke-width="2.8" />
    <text x="280" y="112" font-size="18" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>

    <!-- 右卡：跳板恢复原状 -->
    <rect x="426" y="8" width="400" height="236" rx="20" fill="url(#ee-panel)" stroke="#334155" stroke-width="1.4" />
    <rect x="540" y="24" width="172" height="30" rx="15" fill="#f59e0b" fill-opacity="0.14" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="1.2" />
    <text x="626" y="45" font-size="16" fill="#fcd34d" font-family="system-ui" text-anchor="middle" font-weight="600">跳板恢复原状</text>

    <line x1="456" y1="198" x2="796" y2="198" stroke="url(#ee-ground)" stroke-width="3.4" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 460, y: 199 }" :to="{ x: 792, y: 199 }" side="below" :thickness="10" :gap="20" />

    <!-- 支架与跳板 -->
    <rect x="486" y="160" width="28" height="38" rx="5" fill="url(#ee-post)" />
    <rect x="491" y="163" width="5" height="32" rx="2.5" fill="#ffffff" opacity="0.45" />
    <path d="M 512 170 C 580 170 630 182 678 192" fill="none" stroke="url(#ee-board)" stroke-width="8" stroke-linecap="round" filter="url(#ee-glow)" />
    <path d="M 514 166 C 582 166 632 178 680 188" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.38" />

    <!-- 小球 -->
    <circle cx="674" cy="168" r="36" fill="url(#ee-halo-blue)" class="ee-breathe" />
    <circle cx="674" cy="168" r="15" fill="url(#ee-ball)" stroke="#bfdbfe" stroke-width="1.6" />
    <ellipse cx="668" cy="162" rx="4.4" ry="2.6" fill="#ffffff" opacity="0.82" transform="rotate(-28 668 162)" />

    <!-- 弹力从球心向上；速度在右侧 -->
    <CourseArrow :from="{ x: 674, y: 168 }" :to="{ x: 674, y: 124 }" stroke="#34d399" :stroke-width="3.2" />
    <text x="688" y="144" font-size="17" fill="#6ee7b7" font-family="KaTeX_Math" font-style="italic">
      F
      <tspan font-size="11" dy="3" font-family="system-ui" font-style="normal" font-weight="600">弹</tspan>
    </text>
    <CourseArrow :from="{ x: 724, y: 164 }" :to="{ x: 724, y: 104 }" stroke="#60a5fa" :stroke-width="2.8" />
    <text x="738" y="132" font-size="18" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>
  </svg>
</template>

<style scoped>
.fig-elastic-energy {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
}

.ee-breathe {
  animation: ee-breathe 3.2s ease-in-out infinite;
}

@keyframes ee-breathe {
  0%,
  100% {
    opacity: 0.5;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ee-breathe {
    opacity: 0.75;
    animation: none;
  }
}
</style>
