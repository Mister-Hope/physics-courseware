<script setup lang="ts">
/** 第 10 页配图（例题：电解液中的电流）：电解槽 + 两个电极 A、B + 溶液横截面 S（虚线）。 题目图常显、只画题目给的信息：正离子由 A 向 B 移动、负离子由 B 向 A 移动； 电流方向属于答案，不画。 */
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 360 200" width="340" height="189" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ec-liquid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.2" />
          <stop offset="45%" stop-color="var(--c-accent-2)" stop-opacity="0.07" />
          <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.18" />
        </linearGradient>
        <linearGradient id="ec-metal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.5" />
          <stop offset="45%" stop-color="var(--c-accent-light)" stop-opacity="0.95" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.5" />
        </linearGradient>
        <filter id="ec-soft" x="-60%" y="-20%" width="220%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <!-- 电解槽（U 形槽）与溶液 -->
      <path d="M 44 44 V 164 Q 44 180 60 180 H 300 Q 316 180 316 164 V 44 Z" fill="url(#ec-liquid)" />
      <path d="M 44 44 V 164 Q 44 180 60 180 H 300 Q 316 180 316 164 V 44" fill="none" stroke="var(--c-text-dim)" stroke-width="2" />
      <line x1="46" y1="70" x2="314" y2="70" stroke="var(--c-accent-2)" stroke-width="1.4" opacity="0.55" />
      <line x1="52" y1="72" x2="308" y2="72" stroke="var(--c-text)" stroke-width="1" opacity="0.14" />
      <!-- 电极 A、B -->
      <rect x="97" y="28" width="27" height="146" rx="11" fill="var(--c-accent)" opacity="0.2" filter="url(#ec-soft)" />
      <rect x="236" y="28" width="27" height="146" rx="11" fill="var(--c-accent)" opacity="0.2" filter="url(#ec-soft)" />
      <rect x="107" y="36" width="7" height="130" rx="3.5" fill="url(#ec-metal)" stroke="var(--c-accent)" stroke-width="1.2" />
      <rect x="246" y="36" width="7" height="130" rx="3.5" fill="url(#ec-metal)" stroke="var(--c-accent)" stroke-width="1.2" />
      <text x="110" y="28" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)">A</text>
      <text x="249" y="28" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)">B</text>
      <!-- 溶液横截面 S -->
      <line x1="180" y1="50" x2="180" y2="176" stroke="var(--c-accent)" stroke-width="1.8" stroke-dasharray="7 5" />
      <text x="194" y="60" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)">S</text>
      <!-- 正离子：由 A 向 B 移动 -->
      <text x="145" y="92" text-anchor="middle" font-size="13" fill="var(--c-danger)">正离子</text>
      <CourseArrow :from="{ x: 154, y: 110 }" :to="{ x: 216, y: 110 }" stroke="var(--c-danger)" :stroke-width="2.4" :head-size="9" />
      <path class="ec-flow" d="M 156 110 H 212" fill="none" stroke="var(--c-accent-light)" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.01 11" />
      <circle cx="145" cy="110" r="11" fill="var(--c-danger)" opacity="0.22" filter="url(#ec-soft)" />
      <circle cx="145" cy="110" r="8" fill="rgba(248,113,113,0.22)" stroke="var(--c-danger)" stroke-width="1.6" />
      <text x="145" y="115" text-anchor="middle" font-family="KaTeX_Main" font-size="13" fill="var(--c-danger)">+</text>
      <!-- 负离子：由 B 向 A 移动 -->
      <text x="215" y="132" text-anchor="middle" font-size="13" fill="var(--c-accent-2)">负离子</text>
      <CourseArrow :from="{ x: 206, y: 150 }" :to="{ x: 144, y: 150 }" stroke="var(--c-accent-2)" :stroke-width="2.4" :head-size="9" />
      <path
        class="ec-flow ec-flow-neg"
        d="M 204 150 H 148"
        fill="none"
        stroke="var(--c-sky)"
        stroke-width="3"
        stroke-linecap="round"
        stroke-dasharray="0.01 11"
      />
      <circle cx="215" cy="150" r="11" fill="var(--c-accent-2)" opacity="0.22" filter="url(#ec-soft)" />
      <circle cx="215" cy="150" r="8" fill="rgba(96,165,250,0.22)" stroke="var(--c-accent-2)" stroke-width="1.6" />
      <text x="215" y="155" text-anchor="middle" font-family="KaTeX_Main" font-size="13" fill="var(--c-accent-2)">−</text>
    </svg>
  </div>
</template>

<style scoped>
.ec-flow {
  animation: ec-flow 1.3s linear infinite;
}

@keyframes ec-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -24;
  }
}
</style>
