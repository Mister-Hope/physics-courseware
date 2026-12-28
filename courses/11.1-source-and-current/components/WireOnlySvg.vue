<script setup lang="ts">
/** 第 3 页配图：A、B 两个带正、负电荷的导体用导线 H 相连（题目图常显）。 step ≥ 2 才画出导线中自由电子的定向移动方向（分析标注点击后才出）。 */
const { step = 1 } = defineProps<{ step?: number }>();
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 460 168" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wol-a" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.34" />
          <stop offset="52%" stop-color="var(--c-danger)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0.24" />
        </linearGradient>
        <linearGradient id="wol-b" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.4" />
          <stop offset="52%" stop-color="var(--c-accent-2)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.26" />
        </linearGradient>
        <linearGradient id="wol-wire" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-text)" stop-opacity="0.95" />
          <stop offset="50%" stop-color="var(--c-text)" stop-opacity="0.4" />
          <stop offset="100%" stop-color="var(--c-text)" stop-opacity="0.8" />
        </linearGradient>
        <filter id="wol-blur" x="-40%" y="-70%" width="180%" height="240%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <!-- 导体 A：带正电荷 -->
      <g>
        <rect x="20" y="42" width="100" height="84" rx="15" fill="var(--c-danger)" opacity="0.22" filter="url(#wol-blur)" />
        <rect x="20" y="42" width="100" height="84" rx="15" fill="url(#wol-a)" stroke="var(--c-danger)" stroke-width="1.8" />
        <path d="M 33 52 H 107" stroke="var(--c-danger)" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />
        <text x="30" y="94" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text)">A</text>
        <g v-for="(cx, i) in [60, 82, 104]" :key="`a${i}`">
          <circle :cx="cx" cy="87" r="9.5" fill="var(--c-danger)" opacity="0.2" />
          <circle :cx="cx" cy="87" r="9.5" fill="none" stroke="var(--c-danger)" stroke-width="1" opacity="0.55" />
          <text :x="cx" y="92.5" text-anchor="middle" font-family="KaTeX_Main" font-size="17" fill="var(--c-danger)">+</text>
        </g>
      </g>
      <!-- 导体 B：带负电荷 -->
      <g>
        <rect x="340" y="42" width="100" height="84" rx="15" fill="var(--c-accent-2)" opacity="0.26" filter="url(#wol-blur)" />
        <rect x="340" y="42" width="100" height="84" rx="15" fill="url(#wol-b)" stroke="var(--c-accent-2)" stroke-width="1.8" />
        <path d="M 353 52 H 427" stroke="var(--c-accent-2)" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />
        <text x="349" y="94" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text)">B</text>
        <g v-for="(cx, i) in [380, 402, 424]" :key="`b${i}`">
          <circle :cx="cx" cy="87" r="9.5" fill="var(--c-accent-2)" opacity="0.22" />
          <circle :cx="cx" cy="87" r="9.5" fill="none" stroke="var(--c-accent-2)" stroke-width="1" opacity="0.6" />
          <text :x="cx" y="92.5" text-anchor="middle" font-family="KaTeX_Main" font-size="17" fill="var(--c-accent-2)">−</text>
        </g>
      </g>
      <!-- 导线 H：连接 A、B（带金属管状明暗） -->
      <g fill="none" stroke-linecap="round">
        <path d="M 120 84 H 340" stroke="var(--c-text)" stroke-width="6" opacity="0.1" />
        <path d="M 120 84 H 340" stroke="url(#wol-wire)" stroke-width="1.8" />
      </g>
      <rect x="199" y="55" width="62" height="22" rx="11" fill="var(--c-bg-soft)" stroke="var(--c-border)" stroke-width="1" />
      <text x="230" y="70.5" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">导线 H</text>
      <!-- 分析标注：自由电子沿导线由 B 向 A 定向移动 -->
      <g v-if="step >= 2">
        <CourseArrow :from="{ x: 330, y: 84 }" :to="{ x: 138, y: 84 }" stroke="var(--c-accent-2)" :stroke-width="2.8" :head-size="11" />
        <path
          class="wol-flow"
          d="M 326 84 H 142"
          fill="none"
          stroke="var(--c-accent-light)"
          stroke-width="3.4"
          stroke-linecap="round"
          stroke-dasharray="0.01 13"
        />
        <text x="230" y="120" text-anchor="middle" font-size="14" fill="var(--c-accent-2)">自由电子由 B 向 A 定向移动</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.wol-flow {
  animation: wol-flow 1.3s linear infinite;
}

@keyframes wol-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -26;
  }
}
</style>
