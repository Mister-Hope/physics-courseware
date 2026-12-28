<script setup lang="ts">
/** 第 4 页配图：在 A、B 之间接入装置 P，把电子从 A 搬到 B，A、B 之间的电势差得以维持（题目图常显）。 step ≥ 2 才画出"外电路电子由 B 向 A""P 内部把电子由 A 搬到 B"这两个箭头（分析标注点击后才出）。 */
const { step = 1 } = defineProps<{ step?: number }>();
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 460 204" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sol-a" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.34" />
          <stop offset="52%" stop-color="var(--c-danger)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0.24" />
        </linearGradient>
        <linearGradient id="sol-b" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.4" />
          <stop offset="52%" stop-color="var(--c-accent-2)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.26" />
        </linearGradient>
        <linearGradient id="sol-p" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.34" />
          <stop offset="60%" stop-color="var(--c-accent)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.26" />
        </linearGradient>
        <radialGradient id="sol-p-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
        <filter id="sol-blur" x="-40%" y="-70%" width="180%" height="240%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <!-- 导体 A（正电）与 B（负电） -->
      <g>
        <rect x="28" y="42" width="96" height="56" rx="14" fill="var(--c-danger)" opacity="0.22" filter="url(#sol-blur)" />
        <rect x="28" y="42" width="96" height="56" rx="14" fill="url(#sol-a)" stroke="var(--c-danger)" stroke-width="1.8" />
        <path d="M 40 51 H 112" stroke="var(--c-danger)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
        <text x="36" y="79" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">A</text>
        <g v-for="(cx, i) in [72, 91, 110]" :key="`a${i}`">
          <circle :cx="cx" cy="70" r="8" fill="var(--c-danger)" opacity="0.2" />
          <text :x="cx" y="74.5" text-anchor="middle" font-family="KaTeX_Main" font-size="14" fill="var(--c-danger)">+</text>
        </g>
      </g>
      <g>
        <rect x="336" y="42" width="96" height="56" rx="14" fill="var(--c-accent-2)" opacity="0.26" filter="url(#sol-blur)" />
        <rect x="336" y="42" width="96" height="56" rx="14" fill="url(#sol-b)" stroke="var(--c-accent-2)" stroke-width="1.8" />
        <path d="M 348 51 H 420" stroke="var(--c-accent-2)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
        <text x="344" y="79" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">B</text>
        <g v-for="(cx, i) in [378, 397, 416]" :key="`b${i}`">
          <circle :cx="cx" cy="70" r="8" fill="var(--c-accent-2)" opacity="0.22" />
          <text :x="cx" y="74.5" text-anchor="middle" font-family="KaTeX_Main" font-size="14" fill="var(--c-accent-2)">−</text>
        </g>
      </g>
      <!-- 上方外电路（导线 H）与下方通向装置 P 的导线 -->
      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <path d="M 76 44 V 32 H 380 V 44" />
        <path d="M 76 96 V 150 H 176" />
        <path d="M 284 150 H 380 V 96" />
      </g>
      <rect x="195" y="2" width="62" height="21" rx="10.5" fill="var(--c-bg-soft)" stroke="var(--c-border)" stroke-width="1" />
      <text x="226" y="17" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">导线 H</text>
      <!-- 装置 P -->
      <ellipse cx="230" cy="150" rx="86" ry="56" fill="url(#sol-p-glow)" />
      <rect x="176" y="124" width="108" height="52" rx="13" fill="url(#sol-p)" stroke="var(--c-accent)" stroke-width="1.8" />
      <path d="M 188 133 H 272" stroke="var(--c-accent)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
      <text x="230" y="155" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" fill="var(--c-accent)">P</text>
      <!-- 分析标注：外电路电子由 B 向 A，P 内部把电子由 A 搬到 B -->
      <g v-if="step >= 2">
        <CourseArrow :from="{ x: 368, y: 32 }" :to="{ x: 96, y: 32 }" stroke="var(--c-accent-2)" :stroke-width="2.4" :head-size="10" />
        <path
          class="sol-flow"
          d="M 364 32 H 100"
          fill="none"
          stroke="var(--c-accent-light)"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-dasharray="0.01 13"
        />
        <text x="230" y="62" text-anchor="middle" font-size="13" fill="var(--c-accent-2)">自由电子由 B 向 A 移动</text>
        <CourseArrow :from="{ x: 196, y: 162 }" :to="{ x: 264, y: 162 }" stroke="var(--c-accent-2)" :stroke-width="2.2" :head-size="9" />
        <text x="230" y="196" text-anchor="middle" font-size="13" fill="var(--c-accent-2)">P 不断把电子从 A 搬运到 B</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.sol-flow {
  animation: sol-flow 1.3s linear infinite;
}

@keyframes sol-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -26;
  }
}
</style>
