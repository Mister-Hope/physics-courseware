<script setup lang="ts">
const SPRING_POINTS: string = ((): string => {
  const points: string[] = ["135,112"];
  const start = 135;
  const end = 345;
  const turns = 10;
  const step = (end - start) / (turns * 2);

  for (let index = 1; index < turns * 2; index += 1) points.push(`${(start + step * index).toFixed(1)},${index % 2 === 0 ? 126 : 98}`);

  points.push(`${end},112`);

  return points.join(" ");
})();
</script>

<template>
  <!-- 第 23 页（轻弹簧连接两物块例题）：光滑水平面上 A、B 由轻弹簧相连，压缩后释放，两物块向两侧运动。
       视觉：渐变发光弹簧 + 渐变玻璃金属块 + 方向箭头微光 + 地面冷色反光。 -->
  <svg class="spring-system" viewBox="0 0 480 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光滑水平面上，A、B 两物块由一根轻弹簧相连">
    <defs>
      <linearGradient id="sp-floor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="sp-coil" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#fde68a" />
      </linearGradient>
      <linearGradient id="sp-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.45" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <radialGradient id="sp-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.35" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="sp-shadow" x="-40%" y="-40%" width="180%" height="190%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.4" flood-color="#020617" flood-opacity="0.6" />
      </filter>
      <filter id="sp-glow" x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- 地面 -->
    <circle cx="105" cy="112" r="52" fill="url(#sp-halo)" class="sp-breathe" />
    <circle cx="375" cy="112" r="52" fill="url(#sp-halo)" class="sp-breathe" />
    <line x1="38" y1="135" x2="442" y2="135" stroke="url(#sp-floor)" stroke-width="3.2" stroke-linecap="round" />
    <line x1="44" y1="137" x2="436" y2="137" stroke="#60a5fa" stroke-width="1.2" opacity="0.25" />
    <SurfaceHatch :from="{ x: 42, y: 136 }" :to="{ x: 438, y: 136 }" side="below" :thickness="12" :gap="22" :line-width="1.8" />

    <!-- 弹簧（微光） -->
    <polyline
      :points="SPRING_POINTS"
      fill="none"
      stroke="url(#sp-coil)"
      stroke-width="3.4"
      stroke-linejoin="round"
      stroke-linecap="round"
      filter="url(#sp-glow)"
      class="sp-coil"
    />

    <!-- 物块 A、B -->
    <g filter="url(#sp-shadow)">
      <rect x="75" y="88" width="60" height="47" rx="9" fill="url(#sp-block)" stroke="#bfdbfe" stroke-width="2.2" />
      <rect x="81" y="93" width="48" height="5" rx="2.5" fill="#ffffff" opacity="0.45" />
    </g>
    <g filter="url(#sp-shadow)">
      <rect x="345" y="88" width="60" height="47" rx="9" fill="url(#sp-block)" stroke="#bfdbfe" stroke-width="2.2" />
      <rect x="351" y="93" width="48" height="5" rx="2.5" fill="#ffffff" opacity="0.45" />
    </g>
    <text x="105" y="122" text-anchor="middle" font-size="23" font-family="KaTeX_Main" font-weight="700" fill="#f8fafc">A</text>
    <text x="375" y="122" text-anchor="middle" font-size="23" font-family="KaTeX_Main" font-weight="700" fill="#f8fafc">B</text>

    <!-- 释放后：A 向左、B 向右 -->
    <g filter="url(#sp-glow)">
      <CourseArrow :from="{ x: 65, y: 110 }" :to="{ x: 20, y: 110 }" stroke="#7dd3fc" :stroke-width="3" />
      <CourseArrow :from="{ x: 415, y: 110 }" :to="{ x: 460, y: 110 }" stroke="#7dd3fc" :stroke-width="3" />
    </g>
    <text x="40" y="95" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="#bae6fd">
      v<tspan dy="3.5" font-size="11.5">A</tspan>
    </text>
    <text x="440" y="95" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="#bae6fd">
      v<tspan dy="3.5" font-size="11.5">B</tspan>
    </text>

    <!-- 环境标签 -->
    <rect x="178" y="10" width="124" height="26" rx="13" fill="#334155" fill-opacity="0.4" stroke="#64748b" stroke-opacity="0.55" stroke-width="1.1" />
    <text x="240" y="28" text-anchor="middle" font-size="16.5" font-family="system-ui, sans-serif" fill="#cbd5e1">光滑水平面</text>
  </svg>
</template>

<style scoped>
.spring-system {
  display: block;

  width: 440px;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}

.sp-breathe {
  animation: sp-breathe 3.4s ease-in-out infinite;
}

.sp-coil {
  animation: sp-pulse 2.8s ease-in-out infinite;
}

@keyframes sp-breathe {
  0%,
  100% {
    opacity: 0.45;
  }

  50% {
    opacity: 1;
  }
}

@keyframes sp-pulse {
  0%,
  100% {
    opacity: 0.82;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sp-breathe,
  .sp-coil {
    animation: none;
  }
}
</style>
