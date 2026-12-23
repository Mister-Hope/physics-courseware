<template>
  <!-- 第 5 页：同一起点出发的两段位移——向东 3 km 到电影院、向南 3 km 到体育馆，路程相同但方向不同 -->
  <svg viewBox="0 0 560 250" width="100%" style="display: block; width: 100%; max-width: 32rem; margin: 0 auto" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="two-dir-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="9" r="0.9" fill="var(--c-text-mute)" opacity="0.55" />
      </pattern>
    </defs>
    <!-- 地图底板：半透明面板 + 细点阵 -->
    <rect x="6" y="6" width="548" height="238" rx="18" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="1" />
    <rect x="6" y="6" width="548" height="238" rx="18" fill="url(#two-dir-dots)" opacity="0.5" />
    <!-- 等长提示弧：两段位移到起点的距离相同 -->
    <path d="M 150 62 A 58 58 0 0 1 92 120" fill="none" stroke="var(--c-text-mute)" stroke-width="1.3" stroke-dasharray="3 5" opacity="0.75" />
    <!-- 位移矢量：暖金向东、浅蓝向南，柔光底衬 + 真箭头 -->
    <line x1="92" y1="62" x2="252" y2="62" stroke="var(--c-accent)" stroke-width="20" stroke-linecap="round" opacity="0.12" />
    <line x1="92" y1="62" x2="92" y2="222" stroke="var(--c-velocity)" stroke-width="20" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 92, y: 62 }" :to="{ x: 252, y: 62 }" :head-size="16" stroke="var(--c-accent)" stroke-width="5" />
    <CourseArrow :from="{ x: 92, y: 62 }" :to="{ x: 92, y: 222 }" :head-size="16" stroke="var(--c-velocity)" stroke-width="5" />
    <!-- 公共起点 -->
    <circle cx="92" cy="62" r="13" fill="var(--c-text)" opacity="0.1" />
    <circle cx="92" cy="62" r="7" fill="var(--c-bg-soft)" stroke="var(--c-text)" stroke-width="2.4" />
    <circle cx="92" cy="62" r="2.4" fill="var(--c-text)" />
    <text x="92" y="37" text-anchor="middle" font-size="14" fill="var(--c-text-dim)" letter-spacing="1.5">起点</text>
    <!-- 目的地：电影院（东） -->
    <circle cx="252" cy="62" r="10" fill="var(--c-accent)" opacity="0.18" />
    <text x="272" y="55" font-size="18" font-weight="600" fill="var(--c-accent)" letter-spacing="0.5">电影院</text>
    <text x="272" y="79" font-size="15" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Main" font-size="16">3 km</tspan><tspan>（东）</tspan>
    </text>
    <!-- 目的地：体育馆（南） -->
    <circle cx="92" cy="222" r="10" fill="var(--c-velocity)" opacity="0.18" />
    <text x="118" y="203" font-size="18" font-weight="600" fill="var(--c-velocity)" letter-spacing="0.5">体育馆</text>
    <text x="118" y="227" font-size="15" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Main" font-size="16">3 km</tspan><tspan>（南）</tspan>
    </text>
    <!-- 路程与时间说明 -->
    <rect x="286" y="196" width="252" height="34" rx="17" fill="var(--c-bg-soft)" opacity="0.72" stroke="var(--c-border)" stroke-width="1" />
    <text x="412" y="218.5" text-anchor="middle" font-size="12.5" fill="var(--c-text-dim)">
      <tspan>两段路程都是 </tspan><tspan font-family="KaTeX_Main" font-size="13.5">3 km</tspan><tspan>，用时都是 </tspan><tspan font-family="KaTeX_Main" font-size="13.5">15 min</tspan>
    </text>
  </svg>
</template>
