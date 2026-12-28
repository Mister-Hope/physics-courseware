<template>
  <!-- 第 22 页：求 N 点速度的三种取段方案——① 该点→下一点、② 上一点→该点、③ 上一点→下一点（关于 N 点对称） -->
  <svg viewBox="0 0 620 160" width="100%" style="display: block; width: 100%; max-width: 720px; margin: 0 auto" xmlns="http://www.w3.org/2000/svg">
    <!-- 纸带：与第 20 页同一套深色纸带语言；N 点高亮并加光晕 -->
    <rect
      x="30"
      y="20"
      width="560"
      height="34"
      rx="6"
      fill="color-mix(in srgb, var(--c-text-dim) 10%, transparent)"
      stroke="color-mix(in srgb, var(--c-text-dim) 30%, transparent)"
      stroke-width="1.5"
    />
    <line x1="38" y1="23.5" x2="582" y2="23.5" stroke="var(--c-text)" stroke-width="1" opacity="0.06" />
    <circle cx="150" cy="37" r="5" fill="var(--c-accent)" opacity="0.6" />
    <circle cx="310" cy="37" r="11" fill="var(--c-accent)" opacity="0.2" />
    <circle cx="310" cy="37" r="6.5" fill="var(--c-accent)" />
    <circle cx="308" cy="35" r="1.8" fill="#fff" opacity="0.4" />
    <circle cx="470" cy="37" r="5" fill="var(--c-accent)" opacity="0.6" />
    <!-- 点标注：斜体数学字 + 下标 -->
    <text x="150" y="14" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">
      N<tspan dy="4" font-size="10.5">−1</tspan>
    </text>
    <text x="310" y="14" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">N</text>
    <text x="470" y="14" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">
      N<tspan dy="4" font-size="10.5">+1</tspan>
    </text>
    <!-- 方案 ①：该点 → 下一点（浅蓝） -->
    <line x1="310" y1="80" x2="470" y2="80" stroke="var(--c-velocity)" stroke-width="11" stroke-linecap="round" opacity="0.15" />
    <g stroke="var(--c-velocity)" stroke-width="2.4" stroke-linecap="round">
      <line x1="310" y1="80" x2="470" y2="80" />
      <line x1="310" y1="74" x2="310" y2="86" />
      <line x1="470" y1="74" x2="470" y2="86" />
    </g>
    <text x="390" y="69" text-anchor="middle" font-size="13.5" fill="var(--c-velocity)">① 该点 → 下一点</text>
    <!-- 方案 ②：上一点 → 该点（青绿） -->
    <line x1="150" y1="114" x2="310" y2="114" stroke="var(--c-physics)" stroke-width="11" stroke-linecap="round" opacity="0.15" />
    <g stroke="var(--c-physics)" stroke-width="2.4" stroke-linecap="round">
      <line x1="150" y1="114" x2="310" y2="114" />
      <line x1="150" y1="108" x2="150" y2="120" />
      <line x1="310" y1="108" x2="310" y2="120" />
    </g>
    <text x="230" y="103" text-anchor="middle" font-size="13.5" fill="var(--c-physics)">② 上一点 → 该点</text>
    <!-- 方案 ③：上一点 → 下一点，关于 N 对称（暖金） -->
    <line x1="150" y1="148" x2="470" y2="148" stroke="var(--c-accent)" stroke-width="11" stroke-linecap="round" opacity="0.15" />
    <g stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round">
      <line x1="150" y1="148" x2="470" y2="148" />
      <line x1="150" y1="142" x2="150" y2="154" />
      <line x1="310" y1="142" x2="310" y2="154" />
      <line x1="470" y1="142" x2="470" y2="154" />
    </g>
    <text x="310" y="137" text-anchor="middle" font-size="13.5" fill="var(--c-accent)">
      ③ 上一点 → 下一点（关于 <tspan font-family="KaTeX_Math" font-style="italic" font-size="15">N</tspan> 点对称）
    </text>
  </svg>
</template>
