<!-- 1.3 第 8 页：分子与器壁碰撞（碰前、碰后动量大小相等、方向相反） -->
<template>
  <svg viewBox="0 0 420 196" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="wc-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="35%" stop-color="#64748b" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <pattern id="wc-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#0f172a" stroke-opacity="0.35" stroke-width="1.4" />
      </pattern>
      <radialGradient id="wc-ball" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#b87516" />
      </radialGradient>
      <radialGradient id="wc-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 器壁 -->
    <rect x="330" y="22" width="18" height="150" rx="2" fill="url(#wc-wall)" />
    <rect x="330" y="22" width="18" height="150" rx="2" fill="url(#wc-hatch)" />
    <rect x="330" y="22" width="18" height="150" rx="2" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <rect x="324" y="20" width="4" height="154" rx="2" fill="#e2e8f0" opacity="0.35" />
    <text x="354" y="104" font-size="14" fill="var(--c-text-dim)">器壁</text>
    <!-- 碰前 -->
    <rect x="14" y="50" width="50" height="24" rx="12" fill="var(--c-accent)" fill-opacity="0.12" stroke="var(--c-accent)" stroke-opacity="0.3" />
    <text x="39" y="67" font-size="14" fill="var(--c-accent-light)" text-anchor="middle">碰前</text>
    <circle cx="196" cy="66" r="24" fill="url(#wc-glow)" />
    <circle cx="196" cy="66" r="13" fill="url(#wc-ball)" stroke="#fde68a" stroke-opacity="0.55" stroke-width="1.2" />
    <ellipse cx="191" cy="60" rx="4" ry="2.6" fill="#fff7d6" opacity="0.55" transform="rotate(-25 191 60)" />
    <g stroke="var(--c-accent)" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round">
      <line x1="165" y1="58" x2="177" y2="58" />
      <line x1="160" y1="66" x2="178" y2="66" />
      <line x1="165" y1="74" x2="177" y2="74" />
    </g>
    <CourseArrow :from="{ x: 214, y: 66 }" :to="{ x: 318, y: 66 }" stroke="var(--c-accent)" :stroke-width="2.8" :head-size="9" />
    <text x="262" y="49" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent)">mv</text>
    <!-- 碰后 -->
    <g v-show="step >= 1">
      <rect x="14" y="132" width="50" height="24" rx="12" fill="var(--c-physics)" fill-opacity="0.15" stroke="var(--c-physics)" stroke-opacity="0.35" />
      <text x="39" y="149" font-size="14" fill="var(--c-text-dim)" text-anchor="middle">碰后</text>
      <circle cx="196" cy="148" r="20" fill="var(--c-accent)" opacity="0.07" />
      <circle cx="196" cy="148" r="13" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="4 3" />
      <CourseArrow :from="{ x: 178, y: 148 }" :to="{ x: 74, y: 148 }" stroke="var(--c-accent)" :stroke-width="2.8" :head-size="9" />
      <text x="108" y="131" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent)">−mv</text>
      <g stroke="var(--c-accent)" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round">
        <line x1="220" y1="140" x2="232" y2="140" />
        <line x1="220" y1="148" x2="238" y2="148" />
        <line x1="220" y1="156" x2="232" y2="156" />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();
</script>
