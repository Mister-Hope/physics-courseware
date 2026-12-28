<template>
  <!-- 第 29 页：定滑轮上的轻绳，两端拉力都向下且大小相等（金属滑轮 + 绳槽 + 轮毂铆钉重绘；两端拉力箭头同步脉动，强调等大） -->
  <svg class="fig" viewBox="0 0 300 206" style="max-width: 14.5rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pt-wheel" x1="12%" y1="6%" x2="88%" y2="96%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-50) 82%, transparent)" />
        <stop offset="42%" stop-color="color-mix(in srgb, var(--c-neutral-300) 52%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-600) 72%, transparent)" />
      </linearGradient>
      <linearGradient id="pt-hub" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
      <linearGradient id="pt-rope" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
    </defs>

    <!-- 天花板与斜剖线 -->
    <SurfaceHatch :from="{ x: 66, y: 16 }" :to="{ x: 234, y: 16 }" side="above" :thickness="12" :gap="40" :line-width="3" :hatch-width="1.5" />

    <!-- 吊架：天花板固定座 + 两根斜撑 + 轴心 -->
    <g stroke-linecap="round">
      <rect
        x="108"
        y="10"
        width="18"
        height="9"
        rx="2.5"
        fill="color-mix(in srgb, var(--c-neutral-500) 60%, transparent)"
        stroke="var(--c-neutral-300)"
        stroke-width="1.6"
      />
      <rect
        x="174"
        y="10"
        width="18"
        height="9"
        rx="2.5"
        fill="color-mix(in srgb, var(--c-neutral-500) 60%, transparent)"
        stroke="var(--c-neutral-300)"
        stroke-width="1.6"
      />
      <line x1="117" y1="19" x2="150" y2="66" stroke="var(--c-neutral-500)" stroke-width="3.6" />
      <line x1="183" y1="19" x2="150" y2="66" stroke="var(--c-neutral-500)" stroke-width="3.6" />
      <line x1="118.6" y1="20.6" x2="148.6" y2="63.2" stroke="color-mix(in srgb, var(--c-neutral-200) 55%, transparent)" stroke-width="1.2" />
      <line x1="181.4" y1="20.6" x2="151.4" y2="63.2" stroke="color-mix(in srgb, var(--c-neutral-200) 55%, transparent)" stroke-width="1.2" />
    </g>

    <!-- 滑轮轮体：外轮缘 → 绳槽 → 轮辐 → 轮毂 -->
    <circle cx="150" cy="70" r="26" fill="url(#pt-wheel)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <circle cx="150" cy="70" r="19.5" fill="none" stroke="color-mix(in srgb, var(--c-neutral-700) 78%, transparent)" stroke-width="2.6" />
    <circle
      cx="150"
      cy="70"
      r="16.5"
      fill="color-mix(in srgb, var(--c-bg-soft) 82%, transparent)"
      stroke="color-mix(in srgb, var(--c-neutral-300) 55%, transparent)"
      stroke-width="1.4"
    />
    <g stroke="var(--c-neutral-500)" stroke-width="2.4" stroke-linecap="round">
      <line x1="150" y1="54" x2="150" y2="62" />
      <line x1="136.9" y1="61.5" x2="143.5" y2="65.5" />
      <line x1="163.1" y1="61.5" x2="156.5" y2="65.5" />
      <line x1="136.9" y1="78.5" x2="143.5" y2="74.5" />
      <line x1="163.1" y1="78.5" x2="156.5" y2="74.5" />
      <line x1="150" y1="86" x2="150" y2="78" />
    </g>
    <!-- 轮缘高光弧 -->
    <path
      d="M 130 62 A 22 22 0 0 1 143 49.5"
      fill="none"
      stroke="color-mix(in srgb, var(--c-neutral-50) 72%, transparent)"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <circle cx="150" cy="70" r="6" fill="url(#pt-hub)" stroke="var(--c-bg-soft)" stroke-width="1.4" />
    <circle cx="148" cy="68" r="1.7" fill="color-mix(in srgb, var(--c-neutral-50) 85%, transparent)" />

    <!-- 轻绳：绕过绳槽、两竖直下垂段（金麻绳高光） -->
    <path d="M 122 70 A 28 28 0 0 1 178 70" fill="none" stroke="url(#pt-rope)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="122" y1="70" x2="122" y2="138" stroke="url(#pt-rope)" stroke-width="3.2" stroke-linecap="round" />
    <line x1="178" y1="70" x2="178" y2="138" stroke="url(#pt-rope)" stroke-width="3.2" stroke-linecap="round" />
    <path
      d="M 122 70 A 28 28 0 0 1 178 70"
      fill="none"
      stroke="color-mix(in srgb, var(--c-neutral-50) 55%, transparent)"
      stroke-width="1"
      stroke-linecap="round"
      stroke-dasharray="3 4"
      opacity="0.75"
    />

    <!-- 两段绳上的拉力箭头：同步呼吸，强调大小相等 -->
    <g class="pt-pulse">
      <CourseArrow :from="{ x: 122, y: 138 }" :to="{ x: 122, y: 174 }" stroke="var(--c-accent)" stroke-width="3.4" />
      <CourseArrow :from="{ x: 178, y: 138 }" :to="{ x: 178, y: 174 }" stroke="var(--c-accent)" stroke-width="3.4" />
    </g>

    <text x="99" y="164" text-anchor="middle" font-size="17" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan font-family="KaTeX_Main" dy="4" font-size="12">T</tspan>
    </text>
    <text x="201" y="164" text-anchor="middle" font-size="17" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan font-family="KaTeX_Main" dy="4" font-size="12">T</tspan>
    </text>
    <text x="150" y="198" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">定滑轮：两端拉力都向下、大小相等</text>
  </svg>
</template>

<style scoped>
/* 两端拉力箭头同步脉动：同一相位 → 等大（微动效，尊重减少动态偏好） */
.pt-pulse {
  animation: pt-pulse 2.4s ease-in-out infinite;
}

@keyframes pt-pulse {
  0%,
  100% {
    opacity: 0.72;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pt-pulse {
    opacity: 1;
    animation: none;
  }
}
</style>
