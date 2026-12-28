<script setup lang="ts">
// 2.2-2.3 末页：一条纸带上连续 6 段位移 x1…x6（每段历时 T）
// 版式：深色圆角纸带 + 顶边高光 + 交替淡色分段 + 7 个金色计时点，段名用 KaTeX_Math 斜体 x 与下沉下标。
const SEG_W = 140;
const X0 = 30;
const Y0 = 14;
const H = 48;
const TOTAL_W = SEG_W * 6;
const points = Array.from({ length: 7 }, (_, i) => X0 + i * SEG_W);
</script>

<template>
  <svg
    viewBox="0 0 900 100"
    width="100%"
    role="img"
    aria-label="纸带上连续的六段位移"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <clipPath id="tape6-clip">
        <rect :x="X0" :y="Y0" :width="TOTAL_W" :height="H" rx="10" />
      </clipPath>
    </defs>
    <!-- 纸带本体：深色底、柔边描线、顶部一条高光 -->
    <rect
      :x="X0"
      :y="Y0"
      :width="TOTAL_W"
      :height="H"
      rx="10"
      fill="rgba(148,163,184,.12)"
      stroke="var(--c-line)"
      stroke-width="1.6"
    />
    <g clip-path="url(#tape6-clip)">
      <!-- 交替的淡色分段，让六段一眼可数 -->
      <rect
        v-for="i in 6"
        :key="`tint-${i}`"
        :x="X0 + (i - 1) * SEG_W"
        :y="Y0"
        :width="SEG_W"
        :height="H"
        :fill="i % 2 === 1 ? 'rgba(148,163,184,.07)' : 'transparent'"
      />
      <rect
        :x="X0 + 4"
        :y="Y0 + 3"
        :width="TOTAL_W - 8"
        height="9"
        rx="4.5"
        fill="#fff"
        opacity="0.055"
      />
      <!-- 分段边界 -->
      <line
        v-for="(px, i) in points"
        :key="`div-${i}`"
        :x1="px"
        :x2="px"
        :y1="Y0"
        :y2="Y0 + H"
        :stroke="i === 0 || i === 6 ? 'var(--c-line)' : 'rgba(148,163,184,.34)'"
        stroke-width="1.5"
      />
    </g>
    <!-- 七个计时点：金色小圆点 + 淡光晕 -->
    <g v-for="(px, i) in points" :key="`dot-${i}`">
      <circle :cx="px" :cy="Y0 + H / 2" r="7.5" fill="var(--c-accent)" opacity="0.14" />
      <circle :cx="px" :cy="Y0 + H / 2" r="3" fill="var(--c-accent)" opacity="0.9" />
    </g>
    <!-- 段名 x₁…x₆：大号数学斜体 + 真下标 -->
    <text
      v-for="i in 6"
      :key="`lbl-${i}`"
      :x="X0 + (i - 0.5) * SEG_W"
      y="90"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="30"
      fill="var(--c-text)"
    >
      x<tspan dy="7" font-size="20"> {{ i }}</tspan>
    </text>
  </svg>
</template>
