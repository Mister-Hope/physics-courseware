<script setup lang="ts">
// 2.2-2.3 末页：一条纸带上连续 6 段位移 x1…x6（每段历时 T）
</script>

<template>
  <svg viewBox="0 0 600 118" width="100%" role="img" aria-label="纸带上连续的六段位移">
    <rect
      x="20"
      y="18"
      width="540"
      height="46"
      rx="5"
      fill="rgba(148,163,184,.12)"
      stroke="var(--c-line)"
      stroke-width="1.5"
    />
    <line
      v-for="i in 7"
      :key="i"
      :x1="20 + (i - 1) * 90"
      :x2="20 + (i - 1) * 90"
      y1="18"
      y2="64"
      stroke="var(--c-line)"
      stroke-width="1.5"
    />
    <text
      v-for="i in 6"
      :key="i"
      :x="20 + (i - 0.5) * 90"
      y="98"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="20"
      fill="var(--c-text)"
    >
      x<tspan dy="5" font-size="14">{{ i }}</tspan>
    </text>
  </svg>
</template>
