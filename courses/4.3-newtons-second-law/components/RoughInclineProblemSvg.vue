<template>
  <!-- 第 11 页 题干图：粗糙斜面上的物块 M 既可能沿斜面向上滑、也可能沿斜面向下滑，两支蓝色速度箭头分别画在物块两侧（上滑、下滑），本页不画任何力 -->
  <svg viewBox="0 0 380 250" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rip-wedge" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.15" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="rip-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.66" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.12" />
      </linearGradient>
    </defs>
    <path
      d="M 60 210 L 340 210 L 340 60 Z"
      fill="url(#rip-wedge)"
      stroke="color-mix(in srgb, var(--c-velocity) 55%, transparent)"
      stroke-width="1.8"
    />
    <line x1="96" y1="205" x2="334" y2="77" stroke="var(--c-neutral-200)" stroke-width="1" stroke-linecap="round" opacity="0.16" />
    <SurfaceHatch :from="{ x: 52, y: 210 }" :to="{ x: 348, y: 210 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <g transform="translate(60,210) rotate(-28.2)">
      <SurfaceHatch :from="{ x: 0, y: 0 }" :to="{ x: 317, y: 0 }" side="below" color="#64748b" :line-width="1.6" :thickness="7" :gap="20" />
    </g>
    <path d="M 105 210 A 45 45 0 0 0 99.7 188.7" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="100" y="199" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-neutral-200)" text-anchor="middle">θ</text>
    <g transform="translate(60,210) rotate(-28.2)">
      <rect
        x="127"
        y="-34"
        width="46"
        height="34"
        rx="4"
        fill="url(#rip-block)"
        stroke="var(--c-accent)"
        stroke-width="2.2"
      />
    </g>
    <text x="188" y="106" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-text)" text-anchor="middle">M</text>
    <text x="316" y="95" font-size="12" fill="var(--c-text-dim)" text-anchor="middle">粗糙</text>
    <CourseArrow :from="{ x: 152, y: 111 }" :to="{ x: 112, y: 133 }" stroke="var(--c-velocity)" :stroke-width="2.8" />
    <text x="126" y="110" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-velocity)" text-anchor="middle">v</text>
    <text x="92" y="146" font-size="12" fill="var(--c-velocity)" text-anchor="middle">下滑</text>
    <CourseArrow :from="{ x: 194, y: 88 }" :to="{ x: 235, y: 66 }" stroke="var(--c-velocity)" :stroke-width="2.8" />
    <text x="208" y="66" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-velocity)" text-anchor="middle">v</text>
    <text x="256" y="58" font-size="12" fill="var(--c-velocity)" text-anchor="middle">上滑</text>
  </svg>
</template>
